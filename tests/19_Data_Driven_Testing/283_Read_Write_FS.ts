import { test } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test('reads and writes user data', () => {
  const filePath = path.join(__dirname, '280_Users.json');
  console.log('File path:', filePath);

  // json to JSObject
  const fileData = fs.readFileSync(filePath, 'utf-8');
  const userDataJSObject = JSON.parse(fileData);
  console.log(userDataJSObject);

  console.log(userDataJSObject.username);
  console.log(userDataJSObject.password);  

  // Writing Data to a JSON File

const user = {
  name: "Pramod",
  role: "QA Trainer"
};

const jsonData = JSON.stringify(user);

fs.writeFileSync("output.json", jsonData);
console.log("JSON file created successfully");
});