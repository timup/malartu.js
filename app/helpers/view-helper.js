import { helper } from '@ember/component/helper';

// Permission Helper
// view-helper "admin" "write" => false
// view-helper "write" "write" => true
export function viewHelper(params) {
  console.log(params);
  var isView = params[0];
  var view = params[1];
  if(isView == "admin") {
    return view == "admin";
  }else if(isView == "write"){
    return ["admin", "write"].includes(view);
  }else if(isView == "read"){
    return ["admin", "write", "read"].includes(view);
  }else{
    return false
  }
}

export default helper(viewHelper);
