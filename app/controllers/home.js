import Controller from "@ember/controller";
import { computed } from "@ember/object";
import workspace from "../components/malartu-resource-list/items/workspace";

export default class HomeController extends Controller {
  @computed("model.workspaces.isRunning")
  get filteredWorkspaces() {
    let workspaces = [];

    if (!this.model.workspaces.isRunning) {
      workspaces = this.model.workspaces.value;
    }
    
    return workspaces;
  }
}
