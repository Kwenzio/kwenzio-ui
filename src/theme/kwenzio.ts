import type { KwenzioGlobalPT } from "../config";
import { accordionContentPreset, accordionHeaderPreset, accordionPanelPreset, accordionPreset } from "../components/KwAccordion/preset";
import { autoCompletePreset } from "../components/KwAutoComplete/preset";
import { avatarPreset } from "../components/KwAvatar/preset";
import { avatarGroupPreset } from "../components/KwAvatarGroup/preset";
import { badgePreset } from "../components/KwBadge/preset";
import { breadcrumbPreset } from "../components/KwBreadcrumb/preset";
import { buttonPreset } from "../components/KwButton/preset";
import { cardPreset } from "../components/KwCard/preset";
import { checkboxPreset } from "../components/KwCheckbox/preset";
import { chipPreset } from "../components/KwChip/preset";
import { confirmDialogPreset } from "../components/KwConfirmDialog/preset";
import { dataViewPreset } from "../components/KwDataView/preset";
import { datePickerPreset } from "../components/KwDatePicker/preset";
import { dialogPreset } from "../components/KwDialog/preset";
import { dividerPreset } from "../components/KwDivider/preset";
import { drawerPreset } from "../components/KwDrawer/preset";
import { emptyStatePreset } from "../components/KwEmptyState/preset";
import { fieldsetPreset } from "../components/KwFieldset/preset";
import { fileUploadPreset } from "../components/KwFileUpload/preset";
import { floatLabelPreset } from "../components/KwFloatLabel/preset";
import { fluidPreset } from "../components/KwFluid/preset";
import { iconFieldPreset } from "../components/KwIconField/preset";
import { iftaLabelPreset } from "../components/KwIftaLabel/preset";
import { inplacePreset } from "../components/KwInplace/preset";
import { inputGroupAddonPreset, inputGroupPreset } from "../components/KwInputGroup/preset";
import { inputIconPreset } from "../components/KwInputIcon/preset";
import { inputMaskPreset } from "../components/KwInputMask/preset";
import { inputNumberPreset } from "../components/KwInputNumber/preset";
import { inputOtpPreset } from "../components/KwInputOtp/preset";
import { inputTextPreset } from "../components/KwInputText/preset";
import { listboxPreset } from "../components/KwListbox/preset";
import { menuPreset } from "../components/KwMenu/preset";
import { messagePreset } from "../components/KwMessage/preset";
import { meterGroupPreset } from "../components/KwMeterGroup/preset";
import { multiSelectPreset } from "../components/KwMultiSelect/preset";
import { paginatorPreset } from "../components/KwPaginator/preset";
import { panelPreset } from "../components/KwPanel/preset";
import { passwordPreset } from "../components/KwPassword/preset";
import { popoverPreset } from "../components/KwPopover/preset";
import { progressBarPreset } from "../components/KwProgressBar/preset";
import { progressSpinnerPreset } from "../components/KwProgressSpinner/preset";
import { radioButtonPreset } from "../components/KwRadioButton/preset";
import { ratingPreset } from "../components/KwRating/preset";
import { selectPreset } from "../components/KwSelect/preset";
import { selectButtonPreset } from "../components/KwSelectButton/preset";
import { skeletonPreset } from "../components/KwSkeleton/preset";
import { sliderPreset } from "../components/KwSlider/preset";
import { splitterPanelPreset, splitterPreset } from "../components/KwSplitter/preset";
import { stepItemPreset, stepListPreset, stepPanelPreset, stepPanelsPreset, stepperPreset, stepPreset } from "../components/KwStepper/preset";
import { tabListPreset, tabPanelPreset, tabPanelsPreset, tabPreset, tabsPreset } from "../components/KwTabs/preset";
import { tagPreset } from "../components/KwTag/preset";
import { textareaPreset } from "../components/KwTextarea/preset";
import { tieredMenuPreset } from "../components/KwTieredMenu/preset";
import { timelinePreset } from "../components/KwTimeline/preset";
import { toastPreset } from "../components/KwToast/preset";
import { toggleButtonPreset } from "../components/KwToggleButton/preset";
import { toggleSwitchPreset } from "../components/KwToggleSwitch/preset";
import { toolbarPreset } from "../components/KwToolbar/preset";
import { tooltipPreset } from "../components/KwTooltip/preset";
import { treePreset } from "../components/KwTree/preset";

// Kwenzio styles for Kwenzio components, applied through global PT.
// Each preset lives in its component folder
export const kwenzioPT: KwenzioGlobalPT = {
  accordion: accordionPreset,
  accordionContent: accordionContentPreset,
  accordionHeader: accordionHeaderPreset,
  accordionPanel: accordionPanelPreset,
  autoComplete: autoCompletePreset,
  avatar: avatarPreset,
  avatarGroup: avatarGroupPreset,
  badge: badgePreset,
  breadcrumb: breadcrumbPreset,
  button: buttonPreset,
  card: cardPreset,
  checkbox: checkboxPreset,
  chip: chipPreset,
  confirmDialog: confirmDialogPreset,
  dataView: dataViewPreset,
  datePicker: datePickerPreset,
  dialog: dialogPreset,
  divider: dividerPreset,
  drawer: drawerPreset,
  emptyState: emptyStatePreset,
  fieldset: fieldsetPreset,
  fileUpload: fileUploadPreset,
  floatLabel: floatLabelPreset,
  fluid: fluidPreset,
  iconField: iconFieldPreset,
  iftaLabel: iftaLabelPreset,
  inplace: inplacePreset,
  inputGroup: inputGroupPreset,
  inputGroupAddon: inputGroupAddonPreset,
  inputIcon: inputIconPreset,
  inputMask: inputMaskPreset,
  inputNumber: inputNumberPreset,
  inputOtp: inputOtpPreset,
  inputText: inputTextPreset,
  listbox: listboxPreset,
  menu: menuPreset,
  message: messagePreset,
  meterGroup: meterGroupPreset,
  multiSelect: multiSelectPreset,
  paginator: paginatorPreset,
  panel: panelPreset,
  password: passwordPreset,
  popover: popoverPreset,
  progressBar: progressBarPreset,
  progressSpinner: progressSpinnerPreset,
  radioButton: radioButtonPreset,
  rating: ratingPreset,
  select: selectPreset,
  selectButton: selectButtonPreset,
  skeleton: skeletonPreset,
  slider: sliderPreset,
  splitter: splitterPreset,
  splitterPanel: splitterPanelPreset,
  step: stepPreset,
  stepItem: stepItemPreset,
  stepList: stepListPreset,
  stepPanel: stepPanelPreset,
  stepPanels: stepPanelsPreset,
  stepper: stepperPreset,
  tab: tabPreset,
  tabList: tabListPreset,
  tabPanel: tabPanelPreset,
  tabPanels: tabPanelsPreset,
  tabs: tabsPreset,
  tag: tagPreset,
  textarea: textareaPreset,
  tieredMenu: tieredMenuPreset,
  timeline: timelinePreset,
  toast: toastPreset,
  toggleButton: toggleButtonPreset,
  toggleSwitch: toggleSwitchPreset,
  toolbar: toolbarPreset,
  tooltip: tooltipPreset,
  tree: treePreset,
};
