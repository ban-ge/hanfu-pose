import { viewLabels, type Angle } from './types';

export const mistPinkStyling = "沿用服饰参考的三件式剪裁，按烟粉罗纱写真重新配色：珊瑚粉菱形肚兜绣牡丹与海棠，烟粉百褶长裙配同色内衬，外搭月白敞襟透罗衫。丝光随褶面转折，绣线贴合布面。双侧盘髻，鬓边点缀粉牡丹绢花与垂珠步摇；另选发饰时以所选配饰为准。";

const preset = "【汉服组合摄影】";
const identityLabel = "自定义形象：";
const sceneLabel = "自定义内容：";

export function buildHanfuPrompt(references: ReadonlyArray<{ kind: 'pose' | 'head' | 'costume'; angle: Angle; recolorable?: boolean } | null>, identity: string, content: string, aspect: string) {
  const lines = [preset, "生成一张写实服饰人像照片。"];
  const people: string[] = [];
  let hair = false;
  references.forEach((reference, index) => {
    const image = "图" + (index + 1);
    if (!reference) {
      people.push(image);
      return;
    }
    if (reference.kind === "pose") {
      const angle = viewLabels[reference.angle];
      lines.push(image + "为姿势参考。按" + angle + "机位还原人物朝向、手势、重心和双脚前后关系；将模型动作转化为自然的真人姿态。");
    } else if (reference.kind === "head") {
      hair = true;
      lines.push(image + "为发型配饰参考。仅采用图中的梳发方式、发髻和饰物。按拍摄对象的头型调整冠帽、簪钗的大小和佩戴位置，忽略展示头模的面部轮廓、额头和肤色。");
    } else if (reference.recolorable && content.trim()) {
      lines.push(image + "为素色服饰参考。保留形制、面料和系带位置。自定义内容中指定衣片颜色时采用指定颜色，其余沿用参考图。");
    } else {
      lines.push(image + "为服饰参考。还原衣装形制、面料、纹样、配色、叠穿顺序和系带位置，衣袖与下摆随动作自然垂落。");
    }
  });
  if (people.length) {
    lines.splice(2, 0, "人物身份以" + people[0] + "为准。保持同一个人的实际年龄、脸型、五官比例、眼形、鼻形、唇形和肤色，保留自然的不对称特征，转头、俯拍或仰拍时仍可辨认。换装、梳发或佩戴头饰时，保留本人发际线、额头比例、颧骨与下颌轮廓。脸、颈、手和其他可见皮肤保持一致的肤色基调，随现场光线自然变化。");
    if (!hair) lines.push("沿用" + people[0] + "的发型、发色和发际线。");
  }
  if (identity.trim()) lines.push(people.length ? "自定义形象用于补充与人物参考相符的神态、妆容或气质。" : "按自定义形象塑造人物，年龄、面容和体态协调，保留自然的个人特征。");
  if (content.trim()) lines.push("按自定义内容安排场景、季节和光线，保持选定的服饰、动作与镜头角度。");
  lines.push(
    `参考 Nikon Z8 搭配 50mm 镜头的实拍效果，f/4，1/250s，ISO 200，白平衡 5200K。采用自然光，按 ${aspect === "9:16" ? "9:16 竖版" : aspect} 构图。`,
    "保留皮肤毛孔、眼下细纹和布料经纬。肤色自然，避免过度磨皮和强烈的橙黄滤镜。手指、关节和肢体比例自然，脚底与地面的接触和阴影一致。裙摆长度以服饰参考图为准；有拖尾时保留后摆的长度、落地褶皱和接触阴影。",
    "场景符合服饰年代，排除现代物品和游客。画面无文字、标志或水印。",
  );
  if (identity.trim()) lines.push(identityLabel + identity.trim());
  if (content.trim()) lines.push(sceneLabel + content.trim());
  return lines.join("\n");
}
