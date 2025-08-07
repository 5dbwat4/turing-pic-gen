<!-- App.vue -->
<template>
  <div class="container">
    <n-card>
      <div style="text-align: center">
        <n-h1>自定义图灵班标志</n-h1>
        <n-steps size="small" :current="step">
          <n-step title="上传图片" />
          <n-step title="裁剪图片" />
          <n-step title="下载图片" />
        </n-steps>
      </div>
    </n-card>

    <n-card v-if="step === 1">
      <div class="grid">
        <div style="text-align: center">
          <p>Demo</p>
          <img :src="demo" style="width: 100%; max-width: 768px" />
        </div>
        <div style="text-align: center">
          <p>在下方上传图片</p>
          <n-upload :custom-request="customRequest">
            <n-upload-dragger>
              <div style="margin-bottom: 12px">
                <n-icon size="48" :depth="3">
                  <ImageOutline />
                </n-icon>
              </div>
              <n-text style="font-size: 16px">
                Click or drag a photo to this area to upload
              </n-text>
              <n-p depth="3" style="margin: 8px 0 0 0">
                All files are stored locally.
              </n-p>
            </n-upload-dragger>
          </n-upload>
        </div>
      </div>
    </n-card>

    <n-card v-if="step === 2" style="width: 100%; height: 700px">
      <div class="cropper-container">
        <ImageHandler :imageurl="imageUrl" @finish="handleResult" />
      </div>
    </n-card>

    <n-card v-if="step === 3">
      <n-space justify="center">
        <n-button
          round
          @click="saveImage"
          type="success"
          :render-icon="renderIcon(SaveOutline)"
        >
          保存
        </n-button>
      </n-space>
      <div style="width: 100%">
        <canvas
          id="resultI"
          width="1200"
          height="1200"
          style="width: 400px; height: 400px; margin: 0 auto; display: block"
        ></canvas>
      </div>
      <n-space justify="center">
        <n-button
          round
          @click="step = 2"
          :render-icon="renderIcon(CaretBackOutline)"
        >
          重新裁剪
        </n-button>
        <n-button
          round
          @click="step = 1; imageUrl = ''"
          :render-icon="renderIcon(CaretBackOutline)"
        >
          重新上传
        </n-button>
      </n-space>
    </n-card>
    <p class="footer">
      Made with ❤️ by <a href="https://github.com/5dbwat4">@5dbwat4</a>
    </p>
  </div>
</template>

<script setup>
import { ImageOutline, SaveOutline, CaretBackOutline } from "@vicons/ionicons5";
import {
  NCard,
  NSteps,
  NStep,
  NButton,
  NSpace,
  NH1,
  NIcon,
  NUpload,
  NUploadDragger,
  NP,
  NText,
} from "naive-ui";
import { ref, nextTick, h } from "vue";
import "cropperjs";
import ImageHandler from "@/components/imageHandler.vue";
import demo from "@/assets/demo.png?inline";
import turing from "@/assets/turing.png?inline";
import filesaver from "file-saver";

const step = ref(1);
const imageUrl = ref("");

const customRequest = ({ file }) => {
  const reader = new FileReader();
  reader.onload = () => {
    imageUrl.value = reader.result;
    step.value = 2;
  };
  reader.readAsDataURL(file.file);
};

function renderIcon(icon) {
  return () =>
    h(NIcon, null, {
      default: () => h(icon),
    });
}

const handleResult = async (img) => {
  step.value = 3;
  await nextTick();

  const canvas = document.getElementById("resultI");
  const ctx = canvas.getContext("2d");

  // 白色背景
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, 1200, 1200);

  // 绘制裁剪后的图片
  ctx.drawImage(img, 234, 220, 743, 743);

  // 绘制背景覆盖层
  const bgImg = new Image();
  bgImg.onload = () => ctx.drawImage(bgImg, 0, 0, 1200, 1200);
  bgImg.src = turing;
};

const saveImage = () => {
  const canvas = document.getElementById("resultI");
  canvas.toBlob((blob) => {
    filesaver.saveAs(blob, "turing.png");
  });
};
</script>

<style scoped>
.cropper-container {
  width: 100%;
  height: 500px;
  background-color: #f7f7f7;
}

.cropper-container ::v-deep(cropper-canvas) {
  height: 500px;
}
</style>

<style scoped>
@media screen and (max-width: 768px) {
  .container {
    padding: 12px;
    max-width: 100%;
    box-shadow: none;
  }
}
@media screen and (min-width: 769px) {
  .container {
    padding: 24px;
    max-width: 1080px;
    margin: auto;
    border: 1px solid #e0e0e0;
    margin-top: 36px;
    border-radius: 24px;
  }
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 24px;
  }
}

.footer {
  text-align: center;
  margin-top: 24px;
  font-size: 14px;
  a {
    color: #007bff;
    text-decoration: none;
  }
}
</style>
