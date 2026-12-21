function reverseSentence(str: string): string {
  const words: string[] = str.split(" ");
  let newSentence: string = "";

  for (const word of words) {
    const reversedWord: string = word.split("").reverse().join("");
    newSentence = newSentence ? `${newSentence} ${reversedWord}` : reversedWord;
  }

  return newSentence;
}

const result: string = reverseSentence("we like coding!");
console.log(result); 