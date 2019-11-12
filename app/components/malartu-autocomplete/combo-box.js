import Component from "@ember/component";
import { computed } from "@ember/object";
import { guidFor } from "@ember/object/internals";
import layout from "../../templates/components/malartu-autocomplete/combo-box";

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

  litsTitle: null,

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
   * A unique identifier for the option list
   * Defaults to Ember's GUID for this component instance
   *
   * @property comboBoxId
   * @type {String}
   * @public
   */
  comboBoxId: computed(function() {
    return guidFor(this);
  }),

  /**
   * Callback when selection is changed
   *
   * @property onSelect
   * @type {Function}
   * @default noop
   * @public
   */
  onSelect() {},

  popover: null,

  popoverActive: false,

  popoverWasActive: false,

  selectedOption: null,

  selectedIndex: -1,

  selectedOptions: computed("selected.[]", function() {
    return this.get("selected");
  }),

  actions: {
    handleBlur() {},

    handleClick() {
      const { popoverActive } = this.getProperties("popoverActive");
      !popoverActive && this.set("popoverActive", true);
    },

    handleFocus() {},

    handlePopoverClose() {
      const { popoverActive } = this.getProperties("popoverActive");
      popoverActive && this.set("popoverActive", false);
    },

    handlePopoverOpen(popover) {
      const { popoverActive } = this.getProperties("popoverActive");
      !popoverActive && this.set("popoverActive", true);
      this.set("popover", popover);
    },

    selectOptions(selected) {
      const { onSelect, allowMultiple } = this.getProperties(
        "onSelect",
        "allowMultiple"
      );

      selected && onSelect(selected);

      if (!allowMultiple) {
        this.get("popover.actions").close();
        this.resetVisuallySelectedOptions();
        this.setProperties({ popoverActive: false, popoverWasActive: false });
      }
    }
  },

  handleSelection(newSelected) {
    const { selected, allowMultiple } = this.getProperties(
      "selected",
      "allowMultiple"
    );
    let newlySelectedOptions = selected;

    if (selected.includes(newSelected)) {
      newlySelectedOptions.splice(newlySelectedOptions.indexOf(newSelected), 1);
    } else if (allowMultiple) {
      newlySelectedOptions.push(newSelected);
    } else {
      newlySelectedOptions = [newSelected];
    }

    this.selectOptions(newlySelectedOptions);
  },

  resetVisuallySelectedOptions() {
    this.setProperties({
      selectedOption: undefined,
      selectedIndex: -1
    });

    // from polaris react implementation
    //
    // const {navigableOptions} = this.state;
    // navigableOptions &&
    // navigableOptions.forEach((option) => {
    //   option.active = false;
    // });
  }
});
