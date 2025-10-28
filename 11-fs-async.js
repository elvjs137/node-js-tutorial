const { readFile, writeFile } = require('fs');

readFile('./content/first.txt', 'utf-8', (err, result) => {
  if (err) {
    console.log(err);
    return;
  }

  const first = result;

  readFile('./content/second.txt', 'utf-8', (err, result) => {
    if (err) {
      console.log(err);
      return;
    } else {
      const second = result;

      writeFile(
        './content/result-async.txt',
        `Here is the result: \n${first}\n${second}\n`,
        { flag: 'a' },
        (err, result) => {
          if (err) {
            console.log(err);
            return;
          } else {
            console.log('Success!');
          }
        }
      );
    }
  });
});
