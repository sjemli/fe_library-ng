# Authorization stepup library component

This component is capable to lead user through three scenarios:
1. standard - This scenario is being used within payment authorization, login via OAUTH etc.
    - user calls any endpoint which is annotated as authorization required and returns 418 http status code
    - component fetches available scenarios and serve them to the user via ScenariosGuidepost component passed as param
    - user chooses required scenario
    - component starts authorization process with selected scenario's id
    - component renders scenario steps content and lets user to cooperate
    - component verify every step and behaves accordingly

2. first step init skipped - There is no need to initialize first step of stenario. This case is being used within login process thru username and password.
    - it is possible to select required auth scenario with passing values for first step
    - if it is so, component checkout whether there are all required data for current (first) step and tries to validate it
    - if validation is success next step is rendered
    - the rest is same as in case of scenario #1

3. jump-in - For example in case of returning from external website (external IDP provider within OAUTH login or just authorization via email link) we need to be able to proceed within pending auth process.
    - component is initiated with `inProgressData` object within its props
    - component tries to validate current step
    - in case of success component goes on within auth process
    - the rest is same as in case of scenario #1

This component contains core functionality only. It comes to the scene with already required 418 http status code from outside (module-gen-auth / module-ldb-login / etc).


