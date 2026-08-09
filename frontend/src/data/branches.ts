import type {SajuTerm} from "../types/saju.ts";

export const BRANCHES: SajuTerm[] = [
    {
        id: "jiji-ja",
        category: "지지",
        hanja: "子",
        hangul: "자",
        element: "수",
        yinYang: "양",
        description:
            "자(子)는 십이지지의 첫 번째로, 오행 중 양수(陽水)에 해당하며 띠 동물은 쥐다. 한밤중의 시작을 상징하며, 지혜와 기민함을 의미한다.",
        related: ["ohaeng-su"],
    },
    {
        id: "jiji-chuk",
        category: "지지",
        hanja: "丑",
        hangul: "축",
        element: "토",
        yinYang: "음",
        description:
            "축(丑)은 십이지지의 두 번째로, 오행 중 음토(陰土)에 해당하며 띠 동물은 소다. 겨울 끝자락의 인내를 상징하며, 근면함과 우직함을 의미한다.",
        related: ["ohaeng-to"],
    },
    {
        id: "jiji-in",
        category: "지지",
        hanja: "寅",
        hangul: "인",
        element: "목",
        yinYang: "양",
        description:
            "인(寅)은 십이지지의 세 번째로, 오행 중 양목(陽木)에 해당하며 띠 동물은 호랑이다. 새싹이 힘차게 돋아나는 이른 봄을 상징하며, 추진력과 용맹함을 의미한다.",
        related: ["ohaeng-mok"],
    },
    {
        id: "jiji-myo",
        category: "지지",
        hanja: "卯",
        hangul: "묘",
        element: "목",
        yinYang: "음",
        description:
            "묘(卯)는 십이지지의 네 번째로, 오행 중 음목(陰木)에 해당하며 띠 동물은 토끼다. 화초가 무성해지는 한봄을 상징하며, 유연함과 섬세함을 의미한다.",
        related: ["ohaeng-mok"],
    },
    {
        id: "jiji-jin",
        category: "지지",
        hanja: "辰",
        hangul: "진",
        element: "토",
        yinYang: "양",
        description:
            "진(辰)은 십이지지의 다섯 번째로, 오행 중 양토(陽土)에 해당하며 띠 동물은 용이다. 봄에서 여름으로 넘어가는 변화의 기운을 상징하며, 역동성과 포부를 의미한다.",
        related: ["ohaeng-to"],
    },
    {
        id: "jiji-sa",
        category: "지지",
        hanja: "巳",
        hangul: "사",
        element: "화",
        yinYang: "음",
        description:
            "사(巳)는 십이지지의 여섯 번째로, 오행 중 음화(陰火)에 해당하며 띠 동물은 뱀이다. 초여름의 무르익은 기운을 상징하며, 통찰력과 치밀함을 의미한다.",
        related: ["ohaeng-hwa"],
    },
    {
        id: "jiji-o",
        category: "지지",
        hanja: "午",
        hangul: "오",
        element: "화",
        yinYang: "양",
        description:
            "오(午)는 십이지지의 일곱 번째로, 오행 중 양화(陽火)에 해당하며 띠 동물은 말이다. 한여름 태양이 가장 높이 뜬 때를 상징하며, 열정과 활동성을 의미한다.",
        related: ["ohaeng-hwa"],
    },
    {
        id: "jiji-mi",
        category: "지지",
        hanja: "未",
        hangul: "미",
        element: "토",
        yinYang: "음",
        description:
            "미(未)는 십이지지의 여덟 번째로, 오행 중 음토(陰土)에 해당하며 띠 동물은 양이다. 여름에서 가을로 넘어가는 무르익음을 상징하며, 온화함과 협동심을 의미한다.",
        related: ["ohaeng-to"],
    },
    {
        id: "jiji-sin",
        category: "지지",
        hanja: "申",
        hangul: "신",
        element: "금",
        yinYang: "양",
        description:
            "신(申)은 십이지지의 아홉 번째로, 오행 중 양금(陽金)에 해당하며 띠 동물은 원숭이다. 결실을 맺기 시작하는 초가을을 상징하며, 재치와 응용력을 의미한다.",
        related: ["ohaeng-geum"],
    },
    {
        id: "jiji-yu",
        category: "지지",
        hanja: "酉",
        hangul: "유",
        element: "금",
        yinYang: "음",
        description:
            "유(酉)는 십이지지의 열 번째로, 오행 중 음금(陰金)에 해당하며 띠 동물은 닭이다. 결실이 완성되는 한가을을 상징하며, 정확함과 꼼꼼함을 의미한다.",
        related: ["ohaeng-geum"],
    },
    {
        id: "jiji-sul",
        category: "지지",
        hanja: "戌",
        hangul: "술",
        element: "토",
        yinYang: "양",
        description:
            "술(戌)은 십이지지의 열한 번째로, 오행 중 양토(陽土)에 해당하며 띠 동물은 개다. 가을걷이가 끝나가는 늦가을을 상징하며, 충직함과 책임감을 의미한다.",
        related: ["ohaeng-to"],
    },
    {
        id: "jiji-hae",
        category: "지지",
        hanja: "亥",
        hangul: "해",
        element: "수",
        yinYang: "음",
        description:
            "해(亥)는 십이지지의 열두 번째로, 오행 중 음수(陰水)에 해당하며 띠 동물은 돼지다. 한 해를 마무리하고 다음을 준비하는 초겨울을 상징하며, 성실함과 포용력을 의미한다.",
        related: ["ohaeng-su"],
    },
];