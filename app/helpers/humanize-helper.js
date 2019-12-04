import { helper } from '@ember/component/helper';

export default helper(function humanizeHelper(params, hash) {
  let text = hash.text;

  if(text){
    var split = text.split("_");
    split = split.map(function(word) {
      return word.charAt(0).toUpperCase() + word.slice(1);
    });
    return split.join(" ");
  }
  return "";
});
