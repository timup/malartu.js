import { helper } from '@ember/component/helper';

// Cell Helper
export function timeHelper(params) {
  if(params[0]){
    return new Date(params[0] + "Z").toLocaleString()
  }else{
    return "";
  }
}
export default helper(timeHelper);
