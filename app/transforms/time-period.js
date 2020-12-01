import Transform from '@ember-data/serializer/transform';

export default Transform.extend({
  deserialize(serialized) {
    let deserialized;
    switch(serialized) {
      case "day":
        deserialized = "daily"
        break
      case "week":
        deserialized = "weekly"
        break;
      case "month":
        deserialized = "monthly"
        break;
      case "quarter":
        deserialized = "quarterly"
        break;
      case "year":
        deserialized = "yearly"
        break;
      default:
        deserialized = ""
    }
    return deserialized;
  },

  serialize(deserialized) {
    let serialized;
    switch(deserialized) {
      case "daily":
        serialized = "day"
        break
      case "weekly":
        serialized = "week"
        break;
      case "monthly":
        serialized = "month"
        break;
      case "quarterly":
        serialized = "quarter"
        break;
      case "yearly":
        serialized = "year"
        break;
      default:
        serialized = ""
    }
    return serialized;
  }
});
