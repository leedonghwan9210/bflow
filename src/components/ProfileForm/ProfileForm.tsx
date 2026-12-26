import { EMPLOYMENT_LABELS, HOUSING_LABELS, REGION_LABELS } from '../../constants/labels';
import { HOUSEHOLD_SIZES } from '../../data/medianIncome';
import { EMPTY_PROFILE, type UserProfile } from '../../types/profile';
import { getMedianIncomePercent, getMedianIncomeYear } from '../../utils/medianIncome';
import { ChoiceGroup, toChoices } from '../ChoiceGroup/ChoiceGroup';
import { NumberField } from '../NumberField/NumberField';
import styles from './ProfileForm.module.css';

const REGION_CHOICES = toChoices(REGION_LABELS);
const EMPLOYMENT_CHOICES = toChoices(EMPLOYMENT_LABELS);
const HOUSING_CHOICES = toChoices(HOUSING_LABELS);
const HOUSEHOLD_CHOICES = HOUSEHOLD_SIZES.map((size) => ({ value: size, label: `${size}인` }));
const ENROLLMENT_CHOICES = [
  { value: true, label: '재학·휴학 중' },
  { value: false, label: '아니요' },
];
const HOME_CHOICES = [
  { value: false, label: '무주택' },
  { value: true, label: '집이 있음' },
];

function describeHouseholdIncome(profile: UserProfile, currentYear: number): string {
  const percent = getMedianIncomePercent(
    profile.householdSize,
    profile.householdMonthlyIncome,
    currentYear,
  );
  if (percent === null) return '가구원 수와 함께 입력하면 중위소득 비율을 계산합니다.';
  return `${getMedianIncomeYear(currentYear)}년 기준 중위소득의 약 ${Math.round(percent)}%입니다.`;
}

interface ProfileFormProps {
  profile: UserProfile;
  currentYear: number;
  onChange: (profile: UserProfile) => void;
}

export function ProfileForm({ profile, currentYear, onChange }: ProfileFormProps) {
  const update = (changes: Partial<UserProfile>) => onChange({ ...profile, ...changes });

  return (
    <section className={styles.form} aria-labelledby="profile-heading">
      <div className={styles.heading}>
        <h2 id="profile-heading">내 조건</h2>
        <button type="button" className={styles.reset} onClick={() => onChange(EMPTY_PROFILE)}>
          초기화
        </button>
      </div>

      <NumberField
        label="만 나이"
        unit="세"
        placeholder="예: 26"
        value={profile.age}
        onChange={(age) => update({ age })}
      />
      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={profile.isVeteran}
          onChange={(event) => update({ isVeteran: event.target.checked })}
        />
        의무복무를 마친 제대군인입니다
      </label>
      <ChoiceGroup
        legend="사는 곳"
        choices={REGION_CHOICES}
        value={profile.region}
        onChange={(region) => update({ region })}
      />
      <ChoiceGroup
        legend="취업 상태"
        choices={EMPLOYMENT_CHOICES}
        value={profile.employment}
        onChange={(employment) => update({ employment })}
      />
      <ChoiceGroup
        legend="대학 재학 여부"
        choices={ENROLLMENT_CHOICES}
        value={profile.isEnrolled}
        onChange={(isEnrolled) => update({ isEnrolled })}
      />
      <NumberField
        label="내 연소득 (세전)"
        unit="만원"
        placeholder="예: 3,000"
        value={profile.personalIncome}
        hint="소득이 없으면 0을 입력하세요."
        onChange={(personalIncome) => update({ personalIncome })}
      />
      <ChoiceGroup
        legend="가구원 수 (본인 포함)"
        choices={HOUSEHOLD_CHOICES}
        value={profile.householdSize}
        onChange={(householdSize) => update({ householdSize })}
      />
      <NumberField
        label="가구 월소득 (세전)"
        unit="만원"
        placeholder="예: 250"
        value={profile.householdMonthlyIncome}
        hint={describeHouseholdIncome(profile, currentYear)}
        onChange={(householdMonthlyIncome) => update({ householdMonthlyIncome })}
      />
      <ChoiceGroup
        legend="주택 소유"
        choices={HOME_CHOICES}
        value={profile.ownsHome}
        onChange={(ownsHome) => update({ ownsHome })}
      />
      <ChoiceGroup
        legend="거주 형태"
        choices={HOUSING_CHOICES}
        value={profile.housingType}
        onChange={(housingType) => update({ housingType })}
      />

      <p className={styles.privacy}>입력한 내용은 이 브라우저에만 저장됩니다.</p>
      <a className={styles.jump} href="#results">
        결과 보기
      </a>
    </section>
  );
}
