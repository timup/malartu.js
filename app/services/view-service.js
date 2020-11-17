import Service from "@ember/service";

export default Service.extend({
  // canView("admin", "write") => false
  // canView("write", "write") => true
  canView: function (permissionLevel, view) {
    if (permissionLevel == "owner") {
      return view == "owner";
    } else if (permissionLevel == "admin") {
      return ["owner", "admin", "sales"].includes(view);
    } else if (permissionLevel == "write") {
      return ["owner", "admin", "write", "support", "sales"].includes(view);
    } else if (permissionLevel == "read") {
      return ["owner", "admin", "write", "read", "support", "sales"].includes(
        view
      );
    } else if (permissionLevel == "member") {
      return [
        "owner",
        "admin",
        "write",
        "read",
        "support",
        "sales",
        "member",
      ].includes(view);
    } else {
      return false;
    }
  },
});
