let input = document.querySelector("#input");
let click = document.querySelector("#click");
let as = document.querySelectorAll(".as");

click.addEventListener("click",()=> {
    let str = input.value;
    let strLen = str.length;
    // let strlength = strlength;
    let strUp = str.toUpperCase();
    let strLc = str.toLowerCase();
    let middle = Number(Math.floor(strLen / 2));
    let all = String(str[middle])

    let vowelCount = 0;
    let consountCount = 0;
    let space = 0;
    let word = 0;

    for(let i=0;i<str.length;i++)
    {
        if (str[i] == "a" || str[i] == "e" || str[i] == "i" || str[i] == "o" || str[i] == "u" || str[i] == "A" || str[i] == "E" || str[i] == "I" || str[i] == "O" || str[i] == "U") 
        {
            vowelCount++;
        }
        else if(str[i] == " ")
        {
            space++;
        }
        else
        {
            consountCount++;
        }
    }

    let result = "";
    let resultNext = false;
    let check = "";

    for (let i=0;i<str.length;i++) {
        if (str[i] == " " || str[i] == "_" || str[i] == "-") 
        {
            resultNext = true;
            check = str[i];
        }
        else 
        {
            if (resultNext) 
            {
                result += str[i].toUpperCase();
                resultNext = false;
                if (check === " ")
                    word++;
            }
            else 
            {
                if (result === "")
                {
                    result += str[i].toLowerCase();
                    word = 1;
                } else 
                {
                    result += str[i];
                }
            }
        }
    }
    const ob = [strLen, strUp, strLc, all, vowelCount, consountCount, result, word];
    const na = ["Length : ", "Upper Case : ", "Lower Case : ", "Middle Char : ", "Vowel Count : ", "Consonants : ", "Camel Case : ", "Words : "];
    for (let i=0;i<as.length; i++)
    {
        as[i].textContent = `${na[i]} ${ob[i]}`;
    }
})
