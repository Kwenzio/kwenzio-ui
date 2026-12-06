<script setup lang="ts">
import KwButton from "../KwButton/KwButton.vue";
import KwStep from "./KwStep.vue";
import KwStepItem from "./KwStepItem.vue";
import KwStepList from "./KwStepList.vue";
import KwStepPanel from "./KwStepPanel.vue";
import KwStepPanels from "./KwStepPanels.vue";
import KwStepper from "./KwStepper.vue";

const box = "flex max-w-2xl flex-col items-stretch gap-kw-8 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const steps = [
  { value: "1", title: "Account", text: "Your name and email." },
  { value: "2", title: "Workspace", text: "Name the workspace and invite people." },
  { value: "3", title: "Plan", text: "Choose a plan. You can change it later." },
];
</script>

<template>
  <Story title="KwStepper">
    <Variant title="Horizontal">
      <div :class="box">
        <KwStepper value="2">
          <KwStepList>
            <KwStep v-for="step in steps" :key="step.value" :value="step.value">{{ step.title }}</KwStep>
          </KwStepList>
          <KwStepPanels>
            <KwStepPanel v-for="(step, i) in steps" :key="step.value" v-slot="{ activateCallback }" :value="step.value">
              <p class="m-0 mb-kw-4">{{ step.text }}</p>
              <div class="flex gap-kw-2">
                <KwButton v-if="i > 0" label="Back" outlined @click="activateCallback(steps[i - 1]!.value)" />
                <KwButton v-if="i < steps.length - 1" label="Next" @click="activateCallback(steps[i + 1]!.value)" />
              </div>
            </KwStepPanel>
          </KwStepPanels>
        </KwStepper>
      </div>
    </Variant>

    <Variant title="Vertical">
      <div :class="box">
        <KwStepper value="1">
          <KwStepItem v-for="(step, i) in steps" :key="step.value" :value="step.value">
            <KwStep>{{ step.title }}</KwStep>
            <KwStepPanel v-slot="{ activateCallback }">
              <p class="m-0 mb-kw-4">{{ step.text }}</p>
              <KwButton v-if="i < steps.length - 1" label="Next" @click="activateCallback(steps[i + 1]!.value)" />
            </KwStepPanel>
          </KwStepItem>
        </KwStepper>
      </div>
    </Variant>

    <Variant title="Linear">
      <div :class="box">
        <!-- linear: the user cannot click a step. Only the panel buttons move -->
        <KwStepper value="1" linear>
          <KwStepList>
            <KwStep v-for="step in steps" :key="step.value" :value="step.value">{{ step.title }}</KwStep>
          </KwStepList>
        </KwStepper>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwStepper value="2">
          <KwStepList>
            <KwStep value="1">الحساب</KwStep>
            <KwStep value="2">مساحة العمل</KwStep>
            <KwStep value="3">الخطة</KwStep>
          </KwStepList>
        </KwStepper>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwStepper value="1">
        <KwStepList>
          <KwStep v-for="step in steps" :key="step.value" :value="step.value">{{ step.title }}</KwStep>
        </KwStepList>
        <KwStepPanels>
          <KwStepPanel v-for="step in steps" :key="step.value" :value="step.value">{{ step.text }}</KwStepPanel>
        </KwStepPanels>
      </KwStepper>
    </Variant>
  </Story>
</template>
