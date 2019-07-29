import Mixin from '@ember/object/mixin';

export default Mixin.create({
  saveWithoutPersist() {
    var modelName = this.constructor.modelName;
    var adapter = this.get('store').adapterFor(modelName);
    adapter.set('preventSave', true);
    return this.save();
  }
});
