"""The frozen rule choosing JavaScript repositories; every rejection keeps its reason."""
import pytest

from eval import js_source as s

META = {"license": "MIT", "repository": {"url": "git+https://github.com/o/pkg.git"}}
ROOT = {"name": "pkg", "scripts": {"test": "mocha"}}


def _one(meta=META, root=ROOT):
    return s.select(["pkg"], lambda name: meta, lambda repo: root)[0]


def test_a_single_package_with_a_known_runner_is_kept():
    assert _one() == {"project": "pkg", "rank": 1, "repo": "https://github.com/o/pkg", "verdict": "accepted",
                      "reason": "kept", "runner": "mocha"}


@pytest.mark.parametrize("meta, root, reason", [
    (None, ROOT, "metadata unavailable"),
    ({**META, "repository": "https://gitlab.com/o/pkg"}, ROOT, "no GitHub source"),
    ({**META, "license": "GPL-3.0"}, ROOT, "licence not permissive"),
    ({**META, "license": "MIT AND GPL-3.0"}, ROOT, "licence not permissive"),
    ({"repository": META["repository"]}, ROOT, "licence not permissive"),
    (META, None, "no package.json at the repository root"),
    (META, {**ROOT, "workspaces": ["packages/*"]}, "more than one package"),
    (META, {**ROOT, "name": "root"}, "more than one package"),
    (META, {**ROOT, "scripts": {"test": "tape t.js"}}, "test script uses none of the four runners"),
])
def test_each_rejection_says_why(meta, root, reason):
    value = _one(meta, root)
    assert (value["verdict"], value["reason"]) == ("rejected", reason)


@pytest.mark.parametrize("spelling", ["github:o/pkg", "o/pkg", {"url": "git@github.com:o/pkg.git"},
                                      {"url": "ssh://git@github.com/o/pkg.git#main"}])
def test_repository_spellings_npm_accepts(spelling):
    assert _one({**META, "repository": spelling})["repo"] == "https://github.com/o/pkg"


def test_either_licence_of_a_choice_may_be_permissive():
    assert _one({**META, "license": "(MIT OR GPL-3.0)"})["verdict"] == "accepted"
