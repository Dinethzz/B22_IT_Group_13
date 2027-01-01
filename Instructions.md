# How to run the tests

## Install
Git, Java 21, MySQL 8.0, Node.js 22, and the Task 3 zip (unzip it).

## 1. Create the database (only once)
Run `mysql -u root -p`, then:
```sql
CREATE DATABASE qa_training_app;
CREATE USER 'qa_user'@'%' IDENTIFIED BY 'Qa@12345';
GRANT ALL PRIVILEGES ON qa_training_app.* TO 'qa_user'@'%';
```

## 2. Start the application
In the unzipped Task 3 folder (keep this terminal open):
```
java -jar qa-training-app.jar
```

## 3. Run the tests
In a new terminal:
```
git clone https://github.com/Dinethzz/B22_IT_Group_13
cd B22_IT_Group_13
npm install
npm test
```
- One module: `npm run test:sales` (or `access`, `categories`, `plants`, `users`, `client`)
- Watch in the browser: `npm run open`

## Result
180 tests: 172 pass, 8 fail (application bugs, listed in README.md).

**Warning:** a test run deletes the data in the `qa_training_app` database.
