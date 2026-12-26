export interface EconomyNote {
  id: string;
  term: string;
  question: string;
  explanation: string;
  example: string;
  relatedPolicyIds: readonly string[];
}

export const ECONOMY_NOTES: readonly EconomyNote[] = [
  {
    id: 'median-income',
    term: '기준 중위소득',
    question: '“중위소득 150% 이하”면 나도 될까?',
    explanation:
      '전국 가구를 소득 순으로 세웠을 때 가운데 가구의 소득을 바탕으로 정부가 매년 정하는 금액입니다. 가구원 수에 따라 금액이 다르고, 많은 청년 정책이 이 금액의 몇 %인지로 대상을 정합니다.',
    example:
      '2026년 1인 가구 기준은 월 약 256만원입니다. 혼자 살면서 월 300만원을 번다면 약 117%라서 “150% 이하” 정책의 소득 조건을 충족합니다.',
    relatedPolicyIds: ['seoul-monthly-rent', 'seoul-youth-allowance'],
  },
  {
    id: 'savings-interest',
    term: '적금 이자',
    question: '연 4% 적금인데 이자는 왜 4%가 안 될까?',
    explanation:
      '적금은 매달 나눠 넣습니다. 첫 달에 넣은 돈은 12개월 치 이자를 받지만 마지막 달에 넣은 돈은 한 달 치만 받습니다. 그래서 실제 이자는 원금의 4%가 아니라 절반을 조금 넘는 수준입니다.',
    example:
      '월 30만원씩 1년 동안 연 4% 단리로 넣으면 원금 360만원에 세전 이자는 7만 8천원입니다.',
    relatedPolicyIds: ['youth-future-savings', 'hope-double-account'],
  },
  {
    id: 'tax-free',
    term: '비과세',
    question: '비과세 통장은 얼마나 이득일까?',
    explanation:
      '예금과 적금 이자에는 보통 15.4%의 세금이 붙습니다. 비과세 상품은 이 세금을 떼지 않으므로 이자를 전부 받습니다.',
    example:
      '이자가 10만원이면 일반 통장은 세금을 뺀 8만 4,600원을, 비과세 통장은 10만원을 그대로 받습니다.',
    relatedPolicyIds: ['youth-future-savings', 'youth-housing-dream-account'],
  },
  {
    id: 'rent-conversion',
    term: '전월세 전환',
    question: '보증금을 올리고 월세를 낮추는 게 나을까?',
    explanation:
      '보증금을 월세로 바꿀 때 적용하는 비율이 전월세 전환율입니다. 이 비율이 대출 금리보다 높다면, 대출을 받아 보증금을 올리고 월세를 줄이는 편이 매달 나가는 돈이 적습니다.',
    example:
      '전환율이 5%라면 보증금 1,000만원은 월세 약 4만 2천원과 같습니다. 연 2.5%로 1,000만원을 빌리면 이자는 월 약 2만 1천원입니다.',
    relatedPolicyIds: ['youth-beotimmok', 'seoul-deposit-interest'],
  },
  {
    id: 'pre-tax-income',
    term: '세전 소득',
    question: '정책 신청할 때 통장에 찍힌 금액을 쓰면 될까?',
    explanation:
      '아닙니다. 정책의 소득 기준은 보통 세금과 4대 보험을 빼기 전 금액입니다. 통장에 들어온 돈으로 계산하면 실제보다 소득이 낮게 나와 결과가 달라질 수 있습니다.',
    example:
      '직장인은 원천징수영수증의 총급여를, 프리랜서와 사업자는 소득금액증명원을 확인하면 됩니다.',
    relatedPolicyIds: ['hope-double-account', 'youth-tomorrow-savings'],
  },
  {
    id: 'base-rate',
    term: '기준금리',
    question: '기준금리가 바뀌면 나에게 무슨 일이 생길까?',
    explanation:
      '한국은행이 정하는 금리로, 은행의 예금과 대출 금리가 이를 따라 움직입니다. 기준금리가 오르면 저축 이자와 함께 변동금리 대출의 이자도 늘어나는 경향이 있습니다.',
    example:
      '변동금리로 5,000만원을 빌렸는데 금리가 0.5%p 오르면 1년 이자가 25만원 늘어납니다.',
    relatedPolicyIds: ['youth-beotimmok', 'youth-housing-dream-account'],
  },
];
