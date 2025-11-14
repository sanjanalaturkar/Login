function signup(userName) {
  let users = ['sanjana', 'john', 'alice'];
  if(users.includes(userName)) {
    return "User Already Regsistered, Please Login";
  }
  users.push(userName);
  return "Signup Sucessfull, Please Login";
}