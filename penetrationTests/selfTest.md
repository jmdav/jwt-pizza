## Self Attack

| Item           | Result                                                       |
|----------------|--------------------------------------------------------------|
| Date           | 12/7/2026                                                    |
| Target         | pizza.pizzajames.bond                                        |
| Classification | Security Misconfiguration                                    |
| Severity       | 2                                                            |
| Description    | Default admin credentials are still in place on the website. |
| Images         | <img src="defaultCreds.png" width="800">                     |



| Item           | Result                                                           |
|----------------|------------------------------------------------------------------|
| Date           | 12/7/2026                                                        |
| Target         | pizza.pizzajames.bond                                            |
| Classification | Broken Access Control                                            |
| Severity       | 0                                                                |
| Description    | All URLs are successfully protected against unauthorized access. |
| Images         | <img src="urlBlocked.png" width="800">                           |



s
| Item           | Result                                                                                          |
|----------------|-------------------------------------------------------------------------------------------------|
| Date           | 12/7/2026                                                                                       |
| Target         | pizza.pizzajames.bond                                                                           |
| Classification | Broken Access Control                                                                           |
| Severity       | 3                                                                                               |
| Description    | Pizza price is not validated in JSON request, JWT can be obtained for any price, including free |
| Images         | <img src="pizzaPrice.png" width="800">                                                          |



| Item           | Result                                                                                                                       |
|----------------|------------------------------------------------------------------------------------------------------------------------------|
| Date           | 12/7/2026                                                                                                                    |
| Target         | pizza.pizzajames.bond                                                                                                        |
| Classification | Broken Access Control                                                                                                        |
| Severity       | 1                                                                                                                            |
| Description    | Attempting to access admin endpoints as a non-admin denies requests but gives a full stack trace, exposing server structure. |
| Images         | <img src="unauthorizedDeletion.png" width="800">                                                                             |



| Item           | Result                                                                              |
|----------------|-------------------------------------------------------------------------------------|
| Date           | 12/7/2026                                                                           |
| Target         | pizza.pizzajames.bond                                                               |
| Classification | Injection                                                                           |
| Severity       | 3                                                                                   |
| Description    | All database queries vulnerable to SQL injection. Admin credentials can be changed. |
| Images         | <img src="oopsAllRobert.png" width="800">                                           |