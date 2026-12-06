# T6. Testing, security and quality
Cases and results: `tests.csv`. All 13 tests were run on the deployed site https://mamedovniyaz.free.nf/ on 2026-12-06 and passed. Screenshots: `docs/evidence/t(1).jpg` to `t(9).jpg`, plus `docs/evidence/t(10).jpg`, `t(11).png`, `t(12).png`, and `t(13).png`.


## Manual testing with another person
- Tester: a friend 
- Date and device: 2026-12-06, Redmi 17 phone, deployed site
- Findings: no complaints; the tester reported no problems.

## Defects and corrections
| Defect | Fix | Commit |
|---|---|---|
| Site showed the default InfinityFree page after the first upload | Removed the default file and checked that index.html, css/ and js/ are in htdocs | No Git commit; hosting configuration only |

## Security and dependability
- HTTPS: site opened over https:// in test T-12.
- Input validation: the site has no forms or inputs.
- Secrets: none in the repository; history checked on 2026-12-06.
- Authentication: none.
- Graceful failure: site works without localStorage (T-11).
- Source backup: the code is stored in the GitHub repository.
