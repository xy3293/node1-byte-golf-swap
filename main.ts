import fs from 'fs';

const swap = text => text.replace(/([^\n])([^\n])/gu, '$2$1');

if (fs.existsSync('/input')) {
  for (const name of fs.readdirSync('/input')) {
    const text = fs.readFileSync('/input/' + name, 'utf8');
    fs.writeFileSync('/output/' + name.replace('.in', '.out'), swap(text));
  }
} else {
  process.stdout.write(swap(fs.readFileSync(0, 'utf8')));
}
