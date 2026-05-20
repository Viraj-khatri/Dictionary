// load json file
let dictionary = []
fetch("500_distinct_words.json")
    .then(response => response.json())
    .then(data => {
        dictionary = data
        // console.log(dictionary)
    })
//
function searchWord() {
    let input = document.getElementById("search_box").value.toLowerCase().trim()
    // alert(input)
    // let found = dictionary.find(item => item.word.toLowerCase() == input)
    const found = dictionary.find(item =>
        item.word.toLowerCase() === input
    )
    if (found) {
        document.getElementById("result").innerText = found.meaning
    }
    else {
        document.getElementById("result").innerText = "Word Not Found!"
    }
    // alert(found)
}