// Phosphor icons, regular weight; filled only for the selected tab and active toggles.
import type { Icon as PhosphorIcon } from "phosphor-react-native";
import { ChatCircleIcon } from "phosphor-react-native/src/icons/ChatCircle";
import { PhoneIcon } from "phosphor-react-native/src/icons/Phone";
import { UsersIcon } from "phosphor-react-native/src/icons/Users";
import { GearSixIcon } from "phosphor-react-native/src/icons/GearSix";
import { ArrowLeftIcon } from "phosphor-react-native/src/icons/ArrowLeft";
import { CaretRightIcon } from "phosphor-react-native/src/icons/CaretRight";
import { CaretDownIcon } from "phosphor-react-native/src/icons/CaretDown";
import { MagnifyingGlassIcon } from "phosphor-react-native/src/icons/MagnifyingGlass";
import { XIcon } from "phosphor-react-native/src/icons/X";
import { XCircleIcon } from "phosphor-react-native/src/icons/XCircle";
import { PlusIcon } from "phosphor-react-native/src/icons/Plus";
import { NotePencilIcon } from "phosphor-react-native/src/icons/NotePencil";
import { CheckIcon } from "phosphor-react-native/src/icons/Check";
import { ChecksIcon } from "phosphor-react-native/src/icons/Checks";
import { WarningCircleIcon } from "phosphor-react-native/src/icons/WarningCircle";
import { EyeIcon } from "phosphor-react-native/src/icons/Eye";
import { EyeSlashIcon } from "phosphor-react-native/src/icons/EyeSlash";
import { UserPlusIcon } from "phosphor-react-native/src/icons/UserPlus";
import { UserMinusIcon } from "phosphor-react-native/src/icons/UserMinus";
import { CameraIcon } from "phosphor-react-native/src/icons/Camera";
import { ImageIcon } from "phosphor-react-native/src/icons/Image";
import { ImagesIcon } from "phosphor-react-native/src/icons/Images";
import { SmileyIcon } from "phosphor-react-native/src/icons/Smiley";
import { PaperPlaneRightIcon } from "phosphor-react-native/src/icons/PaperPlaneRight";
import { DotsThreeVerticalIcon } from "phosphor-react-native/src/icons/DotsThreeVertical";
import { PhoneIncomingIcon } from "phosphor-react-native/src/icons/PhoneIncoming";
import { PhoneOutgoingIcon } from "phosphor-react-native/src/icons/PhoneOutgoing";
import { PhoneXIcon } from "phosphor-react-native/src/icons/PhoneX";
import { PhoneDisconnectIcon } from "phosphor-react-native/src/icons/PhoneDisconnect";
import { VideoCameraIcon } from "phosphor-react-native/src/icons/VideoCamera";
import { VideoCameraSlashIcon } from "phosphor-react-native/src/icons/VideoCameraSlash";
import { MicrophoneIcon } from "phosphor-react-native/src/icons/Microphone";
import { MicrophoneSlashIcon } from "phosphor-react-native/src/icons/MicrophoneSlash";
import { SpeakerHighIcon } from "phosphor-react-native/src/icons/SpeakerHigh";
import { SpeakerSlashIcon } from "phosphor-react-native/src/icons/SpeakerSlash";
import { CameraRotateIcon } from "phosphor-react-native/src/icons/CameraRotate";
import { BellIcon } from "phosphor-react-native/src/icons/Bell";
import { BellSlashIcon } from "phosphor-react-native/src/icons/BellSlash";
import { ShieldCheckIcon } from "phosphor-react-native/src/icons/ShieldCheck";
import { ProhibitIcon } from "phosphor-react-native/src/icons/Prohibit";
import { FlagIcon } from "phosphor-react-native/src/icons/Flag";
import { TrashIcon } from "phosphor-react-native/src/icons/Trash";
import { CopyIcon } from "phosphor-react-native/src/icons/Copy";
import { ArrowClockwiseIcon } from "phosphor-react-native/src/icons/ArrowClockwise";
import { ArrowDownIcon } from "phosphor-react-native/src/icons/ArrowDown";
import { WifiSlashIcon } from "phosphor-react-native/src/icons/WifiSlash";
import { TranslateIcon } from "phosphor-react-native/src/icons/Translate";
import { MoonIcon } from "phosphor-react-native/src/icons/Moon";
import { QuestionIcon } from "phosphor-react-native/src/icons/Question";
import { InfoIcon } from "phosphor-react-native/src/icons/Info";
import { SignOutIcon } from "phosphor-react-native/src/icons/SignOut";
import { ClockIcon } from "phosphor-react-native/src/icons/Clock";
import { PaletteIcon } from "phosphor-react-native/src/icons/Palette";
import { PencilSimpleIcon } from "phosphor-react-native/src/icons/PencilSimple";
import { FacebookLogoIcon } from "phosphor-react-native/src/icons/FacebookLogo";
import { KeyIcon } from "phosphor-react-native/src/icons/Key";
import { FileTextIcon } from "phosphor-react-native/src/icons/FileText";
import { CheckCircleIcon } from "phosphor-react-native/src/icons/CheckCircle";
import { CircleIcon } from "phosphor-react-native/src/icons/Circle";
import { BugIcon } from "phosphor-react-native/src/icons/Bug";
import { SwatchesIcon } from "phosphor-react-native/src/icons/Swatches";
import { AtIcon } from "phosphor-react-native/src/icons/At";
import { UserCircleIcon } from "phosphor-react-native/src/icons/UserCircle";
import { LockKeyIcon } from "phosphor-react-native/src/icons/LockKey";
import { EnvelopeIcon } from "phosphor-react-native/src/icons/Envelope";

import { useI18n } from "@/i18n";
import { useThemeColors } from "@/lib/theme";

const icons = {
  chat: ChatCircleIcon,
  phone: PhoneIcon,
  users: UsersIcon,
  gear: GearSixIcon,
  back: ArrowLeftIcon,
  caretRight: CaretRightIcon,
  caretDown: CaretDownIcon,
  search: MagnifyingGlassIcon,
  x: XIcon,
  xCircle: XCircleIcon,
  plus: PlusIcon,
  compose: NotePencilIcon,
  check: CheckIcon,
  checks: ChecksIcon,
  warning: WarningCircleIcon,
  eye: EyeIcon,
  eyeSlash: EyeSlashIcon,
  userPlus: UserPlusIcon,
  userMinus: UserMinusIcon,
  camera: CameraIcon,
  image: ImageIcon,
  images: ImagesIcon,
  smiley: SmileyIcon,
  send: PaperPlaneRightIcon,
  dots: DotsThreeVerticalIcon,
  phoneIncoming: PhoneIncomingIcon,
  phoneOutgoing: PhoneOutgoingIcon,
  phoneX: PhoneXIcon,
  phoneEnd: PhoneDisconnectIcon,
  video: VideoCameraIcon,
  videoSlash: VideoCameraSlashIcon,
  mic: MicrophoneIcon,
  micSlash: MicrophoneSlashIcon,
  speaker: SpeakerHighIcon,
  speakerSlash: SpeakerSlashIcon,
  flip: CameraRotateIcon,
  bell: BellIcon,
  bellSlash: BellSlashIcon,
  shield: ShieldCheckIcon,
  block: ProhibitIcon,
  flag: FlagIcon,
  trash: TrashIcon,
  copy: CopyIcon,
  retry: ArrowClockwiseIcon,
  arrowDown: ArrowDownIcon,
  offline: WifiSlashIcon,
  translate: TranslateIcon,
  moon: MoonIcon,
  question: QuestionIcon,
  info: InfoIcon,
  signOut: SignOutIcon,
  clock: ClockIcon,
  palette: PaletteIcon,
  pencil: PencilSimpleIcon,
  facebook: FacebookLogoIcon,
  key: KeyIcon,
  file: FileTextIcon,
  checkCircle: CheckCircleIcon,
  circle: CircleIcon,
  bug: BugIcon,
  swatches: SwatchesIcon,
  at: AtIcon,
  user: UserCircleIcon,
  lock: LockKeyIcon,
  envelope: EnvelopeIcon,
} satisfies Record<string, PhosphorIcon>;

export type IconName = keyof typeof icons;

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  /** Filled weight: the selected tab and active toggles only. */
  fill?: boolean;
  bold?: boolean;
  /** Flip in Arabic: arrows and carets that point along the reading direction. Never phones, cameras, clocks or checks. */
  mirror?: boolean;
}

export function Icon({ name, size = 24, color, fill, bold, mirror }: IconProps) {
  const c = useThemeColors();
  const { rtl } = useI18n();
  const Glyph = icons[name];
  return <Glyph size={size} color={color ?? c.foreground} weight={fill ? "fill" : bold ? "bold" : "regular"} mirrored={!!mirror && rtl} />;
}
