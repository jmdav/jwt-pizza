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