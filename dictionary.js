const adjectives = require('./adjectives.json');
const nouns = require('./nouns.json');

function randomInt(max) {
  return Math.floor(Math.random() * max);
}

function Definition(word, definition) {
  this.word = word;
  this.definition = definition;
}

function randomEntry(words) {
  return new Definition(words[randomInt(words.length)]);
}

module.exports = {
  randomAdjective: function(callback) {
    callback(randomEntry(adjectives));
  },
  randomNoun: function(callback) {
    callback(randomEntry(nouns));
  }
};
