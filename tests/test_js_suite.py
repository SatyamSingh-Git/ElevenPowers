"""Per-test results from the four JavaScript runners; report shapes captured 2026-12-21 from
mocha, vitest and jest runs, and node:test run for real."""
import json
import shutil

import pytest

from eval import js_suite as s

needs_node = pytest.mark.skipif(not shutil.which("node"), reason="node is not installed")
WANT = {"t/a.js::grp ok": True, "t/a.js::grp bad": False, "t/a.js::grp dup": False}


def _package(script, **more):
    return {"scripts": {"test": script, **more}}


@pytest.mark.parametrize("script, want", [
    ("mocha --reporter spec --check-leaks test/", ("mocha", ["--check-leaks", "test/"])),
    ("xo && c8 mocha -R dot", ("mocha", [])),
    ("vitest --coverage", ("vitest", ["run"])),
    ("vitest run --dir src", ("vitest", ["run", "--dir", "src"])),
    ("jest --coverage --config 'a b.json'", ("jest", ["--config", "a b.json"])),
    ("node --import tsx --test --test-reporter=spec 'test/*.ts'", ("node", ["--import", "tsx", "--test", "test/*.ts"])),
    ("mocha --timeout 5000 --bail", ("mocha", ["--bail"])),
    ("jest --testTimeout=1000 -t name", ("jest", ["-t", "name"])),
    ("npm run lint && npm run unit", ("mocha", ["x"])),
    ("node test.js", None),
    ("tape test/*.js", None),
    ("mocha-junit-thing", None),
    ("borp test/*.js && jest", None),
    ("npm run main && jest", None),
    ("node test/unit-tests.js && mocha test/api-tests.js", None),
    ("mocha a.js && karma start && node tests/pkg.test.cjs", ("mocha", ["a.js"])),
    ("node scripts/build.js && jest", ("jest", [])),
    ("npm run absent && jest", ("jest", [])),
])
def test_the_projects_own_test_command_is_kept_without_its_reporters(script, want):
    assert s.command(_package(script, unit="mocha x", lint="eslint .", main="borp -p test/*.js")) == want


def test_a_package_without_scripts_has_no_command():
    assert s.command({}) is None


def test_mocha_report(tmp_path):
    file = str(tmp_path / "t" / "a.js")
    row = lambda title: {"title": title, "fullTitle": f"grp {title}", "file": file, "err": {}}
    report = {"tests": [row(t) for t in ("ok", "bad", "skipped", "dup", "dup")], "pending": [row("skipped")],
              "passes": [row("ok"), row("dup")], "failures": [row("bad"), row("dup")]}
    assert s.read_mocha(report, tmp_path) == WANT


@pytest.mark.parametrize("skipped", ["skipped", "pending"])
def test_vitest_and_jest_reports_and_a_file_that_does_not_load(tmp_path, skipped):
    row = lambda title, status: {"ancestorTitles": ["grp"], "fullName": f"grp {title}", "status": status, "title": title}
    report = {"testResults": [
        {"name": (tmp_path / "t" / "a.js").as_posix(), "status": "failed", "assertionResults": [
            row("ok", "passed"), row("bad", "failed"), row("skipped", skipped), row("dup", "passed"), row("dup", "failed")]},
        {"name": str(tmp_path / "t" / "broken.js"), "status": "failed", "assertionResults": []}]}
    assert s.read_jest(report, tmp_path) == {**WANT, "t/broken.js::": False}


@needs_node
def test_node_tests_are_named_by_file_and_full_title(tmp_path):
    body = ("const {describe,it,test}=require('node:test');describe('grp',()=>{it('ok',()=>{});"
            "it('bad',()=>{throw new Error('no')});it.skip('skipped',()=>{});"
            "it('dup',()=>{throw new Error('x')});it('dup',()=>{})});")
    (tmp_path / "t").mkdir()
    (tmp_path / "t" / "a.js").write_text(body, encoding="utf8")
    (tmp_path / "t" / "b.js").write_text("require('node:test')('grp ok',()=>{})", encoding="utf8")
    (tmp_path / "t" / "broken.js").write_text("require('./nope')", encoding="utf8")
    value = s.tests(tmp_path, ("node", ["--test", "t/a.js", "t/b.js", "t/broken.js"]), timeout=60)
    assert value == {**WANT, "t/b.js::grp ok": True, "t/broken.js::": False}


@needs_node
def test_a_runner_that_stops_before_reporting_gives_none(tmp_path):
    assert s.tests(tmp_path, ("node", ["--no-such-flag", "--test"]), timeout=60) is None


def test_a_runner_the_project_has_not_installed_gives_none(tmp_path):
    assert s.tests(tmp_path, ("mocha", []), timeout=60) is None


@needs_node
@pytest.mark.parametrize("runner, flag, report", [
    ("mocha", "--timeout,60000", {"passes": [{"file": "a.js", "fullTitle": "ran"}], "failures": []}),
    ("vitest", "--testTimeout=60000", {"testResults": [{"name": "a.js", "status": "passed", "assertionResults": [
        {"fullName": "ran", "status": "passed"}]}]}),
    ("jest", "--testTimeout=60000", {"testResults": [{"name": "a.js", "status": "passed", "assertionResults": [
        {"fullName": "ran", "status": "passed"}]}]})])
def test_each_runner_is_given_a_minute_per_test(tmp_path, runner, flag, report):
    # The defaults, 2 to 5 s, failed a sound test on a busy machine. This runner reports only if given the limit.
    home = tmp_path / "node_modules" / runner
    home.mkdir(parents=True)
    (home / "package.json").write_text(json.dumps({"bin": {runner: "bin.js"}}), encoding="utf8")
    (home / "bin.js").write_text(
        "const a=process.argv.slice(2).join(',');const out=a.match(/(?:output|--outputFile)=([^,]+)/)[1];"
        f"if(a.includes({json.dumps(flag)}))require('fs').writeFileSync(out,{json.dumps(json.dumps(report))});", encoding="utf8")
    assert s.tests(tmp_path, (runner, []), timeout=60) == {"a.js::ran": True}


@needs_node
def test_the_mocha_reporter_needs_only_what_every_mocha_gives_it(tmp_path):
    # ws pins mocha 8, whose own JSON reporter cannot write to a file: 440 passing tests read as none.
    home = tmp_path / "node_modules" / "mocha"
    home.mkdir(parents=True)
    (home / "package.json").write_text(json.dumps({"bin": {"mocha": "bin.js"}}), encoding="utf8")
    (home / "bin.js").write_text(
        "const a=process.argv,at=n=>a[a.indexOf(n)+1];const R=require(at('--reporter'));"
        "const run=new (require('events'))();const test=(title,file)=>({file,fullTitle:()=>title,parent:{file:'t/a.js'}});"
        "new R(run,{reporterOptions:{output:at('--reporter-options').slice('output='.length)}});"
        "run.emit('pass',test('grp ok','t/a.js'));run.emit('fail',test('grp hook'));run.emit('end');", encoding="utf8")
    assert s.tests(tmp_path, ("mocha", []), timeout=60) == {"t/a.js::grp ok": True, "t/a.js::grp hook": False}
