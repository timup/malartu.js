import Component from "@ember/component";
import layout from "../templates/components/malartu-autocomplete";
import { computed } from "@ember/object";

export default Component.extend({
  tagName: "",

  layout,

  /**
   * List of options or option groups to choose from
   *
   * Options may be either simple string values, or
   * objects with the following properties:
   *
   *  value: String. Machine value of the option; this is the value passed to `onChange`
   *  label: String. Human-readable text for the option
   *  disabled: Boolean. Option will be visible, but not selectable
   *
   * Groups are represented by objects with these properties:
   *
   *  title: String. Title for the group
   *  options: (String|Object)[]. List of options
   *
   * @property options
   * @type {(String|Object)[]}
   * @default null
   * @public
   */
  options: null,

  /**
   * collection of selected options
   *
   * @property selected
   * @type {(String|Object)[]}
   * @default null
   * @public
   */
  selected: null,

  /**
   * Allow multiple selections
   *
   * @property allowMultiple
   * @type {Boolean}
   * @default false
   * @public
   */
  allowMultiple: false,

  /**
   * Label for the text field
   *
   * @property label
   * @type {String}
   * @default null
   * @public
   */
  label: null,

  /**
   * Visually hide the label
   *
   * @property labelHidden
   * @type {Boolean}
   * @default false
   * @public
   */
  labelHidden: false,

  /**
   * Display the loading state
   *
   * @property loading
   * @type {Boolean}
   * @default false
   * @public
   */
  loading: false,

  /**
   * A unique identifier for the Autocomplete
   *
   * @property id
   * @type {String}
   * @default null
   * @public
   */
  id: null,

  /**
   * Callback when selection is changed
   *
   * @property onSelect
   * @type {Function}
   * @default noop
   * @public
   */
  onSelect() {},

  conditionalOptions: computed("loading", "options", function() {
    if (this.get("loading")) {
      return [];
    } else {
      return this.get("options");
    }
  }),

  spinnerSize: computed("items.length", function() {
    return "large";
  }).readOnly(),
});
