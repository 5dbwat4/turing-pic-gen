<!-- ImageHandler.vue -->
<template>
  <n-space justify="center" style="margin-bottom: 20px">
    <n-input-group>
      <n-input-group-label>裁剪图片，完成后点击此按钮：</n-input-group-label>
      <n-button @click="cropImage" type="success">裁剪完成</n-button>
    </n-input-group>
  </n-space>

  <cropper-canvas background>
    <cropper-image
      :src="imageurl"
      alt="Picture"
      rotatable
      scalable
      skewable
      translatable
    ></cropper-image>
    <cropper-shade hidden></cropper-shade>
    <cropper-handle action="select" plain></cropper-handle>
    <cropper-selection
      initial-coverage="0.5"
      movable
      resizable
      aspect-ratio="1"
    >
      <cropper-grid role="grid" covered></cropper-grid>
      <cropper-crosshair centered></cropper-crosshair>
      <cropper-handle
        action="move"
        theme-color="rgba(255, 255, 255, 0.35)"
      ></cropper-handle>
      <cropper-handle action="n-resize"></cropper-handle>
      <cropper-handle action="e-resize"></cropper-handle>
      <cropper-handle action="s-resize"></cropper-handle>
      <cropper-handle action="w-resize"></cropper-handle>
      <cropper-handle action="ne-resize"></cropper-handle>
      <cropper-handle action="nw-resize"></cropper-handle>
      <cropper-handle action="se-resize"></cropper-handle>
      <cropper-handle action="sw-resize"></cropper-handle>
    </cropper-selection>
  </cropper-canvas>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";
import "cropperjs";
import { NSpace, NButton, NInputGroup, NInputGroupLabel } from "naive-ui/es";

const props = defineProps({
  imageurl: { type: String, required: true },
});

const emit = defineEmits(["finish"]);

const cropImage = () => {
  document
    .querySelector("cropper-selection")
    .$toCanvas()
    .then((canvas) => {
      const img = new Image();
      img.src = canvas.toDataURL("image/png");
      img.onload = () => emit("finish", img);
    });
};
</script>
