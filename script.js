function convertToRoman(num) {
  	const obj = {
		1: ["M", 1000],
        2: ["CM", 900],
        3: ["D", 500],
        4: ["CD", 400],
        5: ["C", 100],
        6: ["XC", 90],
        7: ["L", 50],
        8: ["XL", 40],
        9: ["X", 10],
        10: ["IX", 9],
        11: ["V", 5],
        12: ["IV", 4],
        13: ["I", 1]
    };

  //your code here
	var result = "";
	  for (let key in obj) {
        while (num >= obj[key]) {
            result += key;
            num -= obj[key];
        }
    }

	return result;

}
// You can test your code by running the above function and printing it to console by pressing the run button at the top. To run it with input 36, uncomment the following line

// console.log(convertToRoman(36));




// do not edit below this line
module.exports = convertToRoman
