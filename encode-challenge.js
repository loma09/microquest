// encode-challenge.js
// Jalanin: node encode-challenge.js
// Paste target HTML lo, terus copy output-nya ke challenges.js

const html = `
<!DOCTYPE html>
<html>
<!-- PASTE TARGET HTML LO DI SINI -->
</html>
`;

const encoded = Buffer.from(html).toString('base64');
console.log('\n✅ Encoded targetCode:\n');
console.log(`targetCode: '${encoded}',`);
console.log('\nCopy paste ke challenges.js\n');