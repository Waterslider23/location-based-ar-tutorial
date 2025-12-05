AFRAME.registerComponent('videoplayback', {
  schema: {
    videoId: { type: 'string', default: 'myVideo' }
  },

  init: function () {
    this.video = document.getElementById(this.data.videoId);
    this.markerVisible = false;
  },

  tick: function () {
    const isVisible = this.el.object3D.visible;
    console.log('isVisible:', isVisible);

    if (isVisible && !this.markerVisible) {
      this.markerVisible = true;
      this.video.play();
    } else if (!isVisible && this.markerVisible) {
      this.markerVisible = false;
      this.video.pause();
    }
  }
});
