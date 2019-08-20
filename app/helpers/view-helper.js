import { helper } from '@ember/component/helper';

// Permission Helper
// view-helper "admin" "write" => false
// view-helper "write" "write" => true
export function viewHelper(params) {
  var isView = params[0];
  var view = params[1];
  if(isView == "owner") {
    return view == "owner";
  }else if(isView == "admin") {
    return ["owner", "admin", "sales"].includes(view);
  }else if(isView == "write"){
    return ["owner", "admin", "write", "support", "sales"].includes(view);
  }else if(isView == "read"){
    return ["owner", "admin", "write", "read", "support", "sales"].includes(view);
  }else{
    return false;
  }
}

export default helper(viewHelper);
