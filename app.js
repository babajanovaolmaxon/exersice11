const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Sonni kiriting: ', (kiritilganSon) => {
    let son = Number(kiritilganSon);

    if (son % 2 === 0) {
        console.log(`${son} - juft son`);
    } else {
        console.log(`${son} - toq son`);
    }
    
    readline.close();
});
