// Test & verification data for Nitrosamine Impurities
const nitrosamineSamples = [
  {
    name: "NDMA (N-Nitrosodimethylamine)",
    smiles: "CN(C)N=O",
    expectedCategory: 5,
    expectedScore: "None",
    ai: "96 ng/day (or 1500*)",
    description: "가장 대표적이고 크기가 작은 니트로사민 불순물. 알파 수소가 [3, 3] 조합으로 CPCA 기본 분류표 영역을 벗어나 카테고리 5로 산출됩니다. (참고: 식약처/EMA 규제 표준 AI는 96 ng/day입니다.)"
  },
  {
    name: "NDEA (N-Nitrosodiethylamine)",
    smiles: "CCN(CC)N=O",
    expectedCategory: 1,
    expectedScore: 1,
    ai: "26.5 ng/day",
    description: "두 개의 에틸 사슬을 가진 대칭 니트로사민. 알파 수소 [2, 2] 조합으로 기본 알파 수소 점수 1점이 부여되어 카테고리 1(26.5 ng/day)로 산출됩니다."
  },
  {
    name: "NDIPA (N-Nitrosodiisopropylamine)",
    smiles: "CC(C)N(C(C)C)N=O",
    expectedCategory: 5,
    expectedScore: "None",
    ai: "1500 ng/day",
    description: "두 개의 이소프로필기를 가진 니트로사민. 양쪽 알파 탄소에 수소가 각각 1개씩 존재하며 [1, 1] 구조로 두 알파 탄소 모두 2개 이상의 알파 수소를 보유하지 않아 카테고리 5로 조기 반환됩니다."
  },
  {
    name: "NEIPA (N-Nitrosoethylisopropylamine)",
    smiles: "CCN(C(C)C)N=O",
    expectedCategory: 3,
    expectedScore: 3,
    ai: "400 ng/day",
    description: "에틸과 이소프로필 비대칭 니트로사민. 알파 수소 [1, 2] 조합으로 알파 수소 기본 점수 3점이 부여되어 최종 카테고리 3(400 ng/day)으로 평가됩니다."
  },
  {
    name: "NDBA (N-Nitrosodibutylamine)",
    smiles: "CCCCN(CCCC)N=O",
    expectedCategory: 1,
    expectedScore: 1,
    ai: "26.5 ng/day",
    description: "두 개의 부틸 사슬을 가진 니트로사민. 알파 수소 [2, 2] 조합으로 기본 점수 1점이 부여되어 카테고리 1(26.5 ng/day)로 산출됩니다."
  },
  {
    name: "NPIP (N-Nitrosopiperidine)",
    smiles: "O=NN1CCCCC1",
    expectedCategory: 3,
    expectedScore: 3,
    ai: "400 ng/day",
    description: "6원 고리 포화 아민(피페리딘) 기원의 니트로사민. 알파 수소 [2, 2]로 기본 1점이며, 6원 포화 고리 인자(+2)가 가산되어 최종 3점(카테고리 3, 400 ng/day)이 됩니다."
  },
  {
    name: "NPYR (N-Nitrosopyrrolidine)",
    smiles: "O=NN1CCCC1",
    expectedCategory: 4,
    expectedScore: 4,
    ai: "1500 ng/day",
    description: "5원 고리 포화 아민(피롤리딘) 기원의 니트로사민. 알파 수소 [2, 2]로 기본 1점이며, 피롤리딘 고리 인자(+3)가 가산되어 최종 4점(카테고리 4, 1500 ng/day)이 됩니다."
  },
  {
    name: "NMOR (N-Nitrosomorpholine)",
    smiles: "O=NN1CCOCC1",
    expectedCategory: 2,
    expectedScore: 2,
    ai: "100 ng/day",
    description: "6원 고리에 산소가 포함된 모폴린 유래 불순물. 알파 수소 [2, 2]로 기본 1점이며, 모폴린 고리 예외 규정(+1)이 가산되어 최종 2점(카테고리 2, 100 ng/day)이 됩니다."
  },
  {
    name: "NMPA (N-Nitrosomethylphenylamine)",
    smiles: "CN(C1=CC=CC=C1)N=O",
    expectedCategory: 2,
    expectedScore: 2,
    ai: "100 ng/day",
    description: "방향족 페닐기가 질소에 직접 결합된 사례. 메틸(3H)과 페닐 C(0H)로 알파 수소 조합 [0, 3]이 적용되어 기본 점수 2점으로 카테고리 2(100 ng/day)가 됩니다. 알파 탄소 자체가 방향족 고리 일부분이므로 Aryl 활성화 감산은 적용되지 않습니다."
  },
  {
    name: "NDELA (N-Nitrosodiethanolamine)",
    smiles: "OCCN(CCO)N=O",
    expectedCategory: 3,
    expectedScore: 3,
    ai: "400 ng/day",
    description: "양쪽 베타 탄소에 하이드록실기(-OH)가 연결된 구조. 알파 수소 [2, 2]로 기본 1점이며, 양쪽 베타-OH 탈활성화 인자가 각각 +1점씩 가산되어 총 3점(카테고리 3, 400 ng/day)이 됩니다."
  },
  {
    name: "N-Nitroso-valsartan (Desvaleryl)",
    smiles: "CC(C)C(C(=O)O)N(CC1=CC=C(C=C1)C2=CC=CC=C2C3=NNN=N3)N=O",
    expectedCategory: 4,
    expectedScore: 4,
    ai: "1500 ng/day",
    description: "고혈압 치료제 발사르탄에서 발견되는 대표적인 의약품 유래 니트로사민(NDSRI) 불순물. 알파 수소 [1, 2](기본 3점) + 카르복실산 존재(+3점) - 알파 Aryl 활성기(-1점) - 베타 Methyl 활성기(-1점) = 최종 4점(카테고리 4, 1500 ng/day)으로 계산됩니다."
  },
  {
    name: "N-Nitroso-sarcosine (NSAR)",
    smiles: "CN(CC(=O)O)N=O",
    expectedCategory: 4,
    expectedScore: 4,
    ai: "1500 ng/day",
    description: "사르코신 아미노산 유래 불순물. 알파 수소 [2, 3]으로 기본 1점이며, 카르복실산 인자(+3점)가 추가되어 최종 4점(카테고리 4, 1500 ng/day)이 됩니다."
  },
  {
    name: "N-Nitroso-proline (NPRO)",
    smiles: "O=NN1CCCC1C(=O)O",
    expectedCategory: 4,
    expectedScore: 9,
    ai: "1500 ng/day",
    description: "프롤린 아미노산 유래 불순물. 알파 수소 [1, 2](기본 3점) + 카르복실산(+3점) + 피롤리딘 고리(+3점) = 총 9점(카테고리 4, 1500 ng/day)으로 매우 안전한 등급에 속합니다."
  },
  {
    name: "N-Nitroso-duloxetine",
    smiles: "CN(CC(OC1=CC=CC2=CC=CC=C12)C3=CC=CO3)N=O",
    expectedCategory: 1,
    expectedScore: 1,
    ai: "26.5 ng/day",
    description: "둘록세틴 유래 니트로사민 불순물. 알파 수소 [2, 3]으로 기본 1점이 부여되어 카테고리 1(26.5 ng/day)로 분류됩니다."
  },
  {
    name: "N-Nitroso-nortriptyline",
    smiles: "CN(CCC=C1C2=CC=CC=C2CCC3=CC=CC=C13)N=O",
    expectedCategory: 1,
    expectedScore: 1,
    ai: "26.5 ng/day",
    description: "노르트립틸린 유래 니트로사민 불순물. 알파 수소 [2, 3]으로 기본 1점이 부여되어 카테고리 1(26.5 ng/day)로 분류됩니다."
  }
];

// Export for environments
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { nitrosamineSamples };
} else {
  window.nitrosamineSamples = nitrosamineSamples;
}
