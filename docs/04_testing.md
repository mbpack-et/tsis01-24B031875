# T6. Testing, security and quality
The testing matrix is `docs/tests.csv`. The screenshots in `docs/evidence/` do not by themselves prove all recorded assertions. PASS rows should be supported by live reruns; NOT RUN and NOT VERIFIED rows must not be reported as passed. The matrix currently records 13 original cases plus T-14 to T-16 for remaining section and privacy coverage.


## Manual testing with another person
- Tester: a friend (identity omitted to keep the public record privacy-safe)
- Date and device: 2026-12-06, Redmi 17 phone, deployed public site
- Findings: the friend reported no problems with the deployed site
- Status: T-13 PASS; the test record is present in docs/tests.csv and screenshot evidence is docs/evidence/t(13).png

## Browser compatibility
- Original browser: Microsoft Edge
- Second browser: Google Chrome
- Status: T-10 PASS based on the stated browser pair; evidence is docs/evidence/t(10).jpg

## Defects and corrections
| Defect | Fix | Commit |
|---|---|---|
| Site showed the default InfinityFree page after the first upload | Removed the default file and checked that index.html, css/ and js/ are in htdocs | No Git commit; hosting configuration only |

## Security and dependability
- HTTPS: site opened over https:// in test T-12.
- Input validation: the site has no forms or inputs.
- Secrets: no credentials were intentionally added; a dedicated secret-history scan is not present and T-12 is not a substitute.
- Authentication: none.
- Graceful failure: site works without localStorage (T-11).
- Source backup: the code is stored in the GitHub repository.
