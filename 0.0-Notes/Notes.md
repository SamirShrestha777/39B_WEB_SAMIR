# Notes for Hamro Sahar

## how to write commits
1. feat :
        When you add any feature to your project.
        for example: feat(reports): added nearby reports endpoint for the map
2. fix:
        When you add some fixes to your project
        for example: fix(auth): fixed login cookie not being cleared on logout
3. test:
        When you add test cases to your project
        for example: test(reports): tested report CRUD against all constraints with success

## Sprint 1 commit ideas (one branch per feature)
- feat(auth): register, login, logout and me with JWT cookie
- feat(db): users and reports tables created on server start
- feat(reports): create, read, update and delete reports
- feat(map): nearby reports search with distance and filters
- feat(admin): ward admin can change report status
- test(auth): checked duplicate email, wrong password, missing token
- test(reports): checked owner-only edit/delete and hidden reports

## Windows PowerShell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
Set-ExecutionPolicy -Scope Process Bypass

## JWT
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
