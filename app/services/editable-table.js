import Service from '@ember/service';

export default Service.extend({
  editing: null,
  edit(id) { this.set('editing', id); }
})
