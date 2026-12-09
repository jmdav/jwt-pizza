## Self Attack

| Item           | Result                                                       |
|----------------|--------------------------------------------------------------|
| Date           | 12/7/2026                                                    |
| Target         | pizza.pizzajames.bond                                        |
| Classification | Security Misconfiguration                                    |
| Severity       | 2                                                            |
| Description    | Default admin credentials are still in place on the website. |
| Images         | <img src="defaultCreds.png" width="800">                     |
| Corrections    | Default accounts wiped from database.                        |



| Item           | Result                                                           |
|----------------|------------------------------------------------------------------|
| Date           | 12/7/2026                                                        |
| Target         | pizza.pizzajames.bond                                            |
| Classification | Broken Access Control                                            |
| Severity       | 0                                                                |
| Description    | All URLs are successfully protected against unauthorized access. |
| Images         | <img src="urlBlocked.png" width="800">                           |
| Corrections    | None                                                             |



| Item           | Result                                                                                          |
|----------------|-------------------------------------------------------------------------------------------------|
| Date           | 12/7/2026                                                                                       |
| Target         | pizza.pizzajames.bond                                                                           |
| Classification | Broken Access Control                                                                           |
| Severity       | 3                                                                                               |
| Description    | Pizza price is not validated in JSON request, JWT can be obtained for any price, including free |
| Images         | <img src="pizzaPrice.png" width="800">                                                          |
| Corrections    | Change orders to lookup price based on the actual menu item, not trust the request              |



| Item           | Result                                                                                                                       |
|----------------|------------------------------------------------------------------------------------------------------------------------------|
| Date           | 12/7/2026                                                                                                                    |
| Target         | pizza.pizzajames.bond                                                                                                        |
| Classification | Broken Access Control                                                                                                        |
| Severity       | 1                                                                                                                            |
| Description    | Attempting to access admin endpoints as a non-admin denies requests but gives a full stack trace, exposing server structure. |
| Images         | <img src="unauthorizedDeletion.png" width="800">                                                                             |
| Corrections    | Remove stack trace prints from the default error                                                                             |



| Item           | Result                                                                              |
|----------------|-------------------------------------------------------------------------------------|
| Date           | 12/7/2026                                                                           |
| Target         | pizza.pizzajames.bond                                                               |
| Classification | Injection                                                                           |
| Severity       | 3                                                                                   |
| Description    | All database queries vulnerable to SQL injection. Admin credentials can be changed. |
| Images         | <img src="oopsAllRobert.png" width="800">                                           |
| Corrections    | Sanitize all data before it gets put into an SQL query.                             |

## Peer Attack

| Item           | Result                                                     |
|----------------|------------------------------------------------------------|
| Date           | 12/9/2026                                                  |
| Target         | https://pizza.bradleycs.click/                             |
| Classification | Broken Access Control                                      |
| Severity       | 0                                                          |
| Description    | Default admin credentials are not in place on the website. |
| Images         | <img src="noCreds.png" width="800">                        |
| Corrections    | None                                                       |



| Item           | Result                                                                                 |
|----------------|----------------------------------------------------------------------------------------|
| Date           | 12/9/2026                                                                              |
| Target         | https://pizza.bradleycs.click/                                                         |
| Classification | Broken Access Control                                                                  |
| Severity       | 0                                                                                      |
| Description    | Pizza price is validated in JSON request, JWT orders are corrected to the actual price |
| Images         | <img src="correctPrice.png" width="800">                                               |
| Corrections    | None                                                                                   |



| Item           | Result                                            |
|----------------|---------------------------------------------------|
| Date           | 12/9/2026                                         |
| Target         | https://pizza.bradleycs.click/                    |
| Classification | Injection                                         |
| Severity       | 0                                                 |
| Description    | Disappointingly not vulnerable to SQL injection   |
| Images         | <img src="JustAWeirdUsernameNow.png" width="800"> |
| Corrections    | None                                              |



| Item           | Result                                            |
|----------------|---------------------------------------------------|
| Date           | 12/9/2026                                         |
| Target         | https://pizza.bradleycs.click/                    |
| Classification | Broken Access Control                             |
| Severity       | 0                                                 |
| Description    | Empty password string doesn't work as wildcard    |
| Images         | <img src="EmailPasswordRequired.png" width="800"> |
| Corrections    | None                                              |



| Item           | Result                                               |
|----------------|------------------------------------------------------|
| Date           | 12/9/2026                                            |
| Target         | https://pizza.bradleycs.click/                       |
| Classification | Broken Access Control                                |
| Severity       | 1                                                    |
| Description    | Errors print stack traces, exposing server structure |
| Images         | <img src="stackTrace.png" width="800">               |
| Corrections    | Remove stack trace from default error                |

## Summary

Even when you've been working with a codebase for months, it's really easy to let massive vulnerabilities slip (and AI agents won't fix them unless asked)! So, security audits are a critical part of developing any stable and secure application. AI is generally good at finding these security flaws, but you have to remember to ask—and verify solutions are effective once they're in place. Never trust your front end to deliver safe HTTP requests to your server, as anyone can go in and modify those requests any way they want. This is especially dangerous with SQL, where it's remarkably easy to accidentally allow command injection. 
Also, pen testing is fun! I enjoyed destroying my entire production database messing with SQL injection.