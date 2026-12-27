import { useState } from 'react';

interface SignUpFormProps {
  onClose: () => void;
  onSignUp: (userData: UserData) => void;
}

export interface UserData {
  name: string;
  email: string;
  password: string;
  phone: string;
  birth: string;
  gender: string;
  agreed: boolean;
}

export default function SignUpPage({ onClose, onSignUp }: SignUpFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UserData>({
    name: '',
    email: '',
    password: '',
    phone: '',
    birth: '',
    gender: '',
    agreed: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof UserData, string>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [passwordConfirmError, setPasswordConfirmError] = useState('');

  const handleChange = (field: keyof UserData, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validateStep1 = () => {
    const newErrors: Partial<Record<keyof UserData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = '이름을 입력해주세요.';
    }

    if (!formData.email.trim()) {
      newErrors.email = '이메일을 입력해주세요.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '올바른 이메일 형식이 아닙니다.';
    }

    if (!formData.password) {
      newErrors.password = '비밀번호를 입력해주세요.';
    } else if (formData.password.length < 8) {
      newErrors.password = '비밀번호는 8자 이상이어야 합니다.';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])/.test(formData.password)) {
      newErrors.password = '영문 대/소문자, 숫자를 포함해야 합니다.';
    }

    if (!passwordConfirm) {
      setPasswordConfirmError('비밀번호 확인을 입력해주세요.');
    } else if (formData.password !== passwordConfirm) {
      setPasswordConfirmError('비밀번호가 일치하지 않습니다.');
    } else {
      setPasswordConfirmError('');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0 && formData.password === passwordConfirm && passwordConfirm !== '';
  };

  const validateStep2 = () => {
    const newErrors: Partial<Record<keyof UserData, string>> = {};

    if (!formData.phone.trim()) {
      newErrors.phone = '전화번호를 입력해주세요.';
    } else if (!/^\d{2,3}-?\d{3,4}-?\d{4}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = '올바른 전화번호 형식이 아닙니다.';
    }

    if (!formData.birth) {
      newErrors.birth = '생년월일을 입력해주세요.';
    }

    if (!formData.gender) {
      newErrors.gender = '성별을 선택해주세요.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = () => {
    if (validateStep2()) {
      if (!formData.agreed) {
        setErrors({ agreed: '약관에 동의해주세요.' });
        return;
      }
      onSignUp(formData);
    }
  };

  const getPasswordStrength = () => {
    const pwd = formData.password;
    if (!pwd) return { level: 0, text: '', color: '' };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^a-zA-Z0-9]/.test(pwd)) score++;

    if (score <= 2) return { level: 1, text: '약함', color: 'bg-red-500' };
    if (score <= 3) return { level: 2, text: '보통', color: 'bg-yellow-500' };
    if (score <= 4) return { level: 3, text: '강함', color: 'bg-green-500' };
    return { level: 4, text: '매우 강함', color: 'bg-blue-500' };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* 뒤로가기 */}
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 mb-6 transition-colors"
        >
          <i className="fas fa-arrow-left"></i>
          <span>돌아가기</span>
        </button>

        {/* 헤더 */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
            <i className="fas fa-user-plus text-white text-2xl"></i>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">회원가입</h1>
          <p className="text-gray-500 dark:text-gray-400">MyShop의 회원이 되어 다양한 혜택을 누려보세요!</p>
        </div>

        {/* 진행 상태 */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-blue-500' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step >= 1 ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
            }`}>
              {step > 1 ? <i className="fas fa-check text-xs"></i> : '1'}
            </div>
            <span className="text-sm font-medium hidden sm:inline">계정 정보</span>
          </div>
          <div className={`w-12 h-0.5 ${step >= 2 ? 'bg-blue-500' : 'bg-gray-200 dark:bg-gray-700'}`}></div>
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-blue-500' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step >= 2 ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
            }`}>
              2
            </div>
            <span className="text-sm font-medium hidden sm:inline">개인 정보</span>
          </div>
        </div>

        {/* 폼 카드 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 dark:border-gray-700">
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                <i className="fas fa-lock text-blue-500"></i>
                계정 정보 입력
              </h2>

              {/* 이름 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  이름 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <i className="fas fa-user absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="홍길동"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                      errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 dark:border-gray-600 focus:ring-blue-500'
                    } bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.name}</p>}
              </div>

              {/* 이메일 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  이메일 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <i className="fas fa-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="example@email.com"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                      errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 dark:border-gray-600 focus:ring-blue-500'
                    } bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.email}</p>}
              </div>

              {/* 비밀번호 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  비밀번호 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <i className="fas fa-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                    placeholder="8자 이상, 영문 대/소문자, 숫자 포함"
                    className={`w-full pl-10 pr-12 py-3 rounded-xl border ${
                      errors.password ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 dark:border-gray-600 focus:ring-blue-500'
                    } bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
                {/* 비밀번호 강도 표시 */}
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded-full ${
                            i <= passwordStrength.level ? passwordStrength.color : 'bg-gray-200 dark:bg-gray-600'
                          }`}
                        ></div>
                      ))}
                    </div>
                    <p className={`text-xs ${
                      passwordStrength.level <= 1 ? 'text-red-500' :
                      passwordStrength.level <= 2 ? 'text-yellow-500' :
                      'text-green-500'
                    }`}>
                      비밀번호 강도: {passwordStrength.text}
                    </p>
                  </div>
                )}
                {errors.password && <p className="text-red-500 text-xs mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.password}</p>}
              </div>

              {/* 비밀번호 확인 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  비밀번호 확인 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <i className="fas fa-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type={showPasswordConfirm ? 'text' : 'password'}
                    value={passwordConfirm}
                    onChange={(e) => {
                      setPasswordConfirm(e.target.value);
                      if (passwordConfirmError) setPasswordConfirmError('');
                    }}
                    placeholder="비밀번호를 다시 입력하세요"
                    className={`w-full pl-10 pr-12 py-3 rounded-xl border ${
                      passwordConfirmError ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 dark:border-gray-600 focus:ring-blue-500'
                    } bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <i className={`fas ${showPasswordConfirm ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
                {passwordConfirm && formData.password === passwordConfirm && !passwordConfirmError && (
                  <p className="text-green-500 text-xs mt-1"><i className="fas fa-check-circle mr-1"></i>비밀번호가 일치합니다.</p>
                )}
                {passwordConfirmError && <p className="text-red-500 text-xs mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{passwordConfirmError}</p>}
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3.5 rounded-xl font-bold hover:opacity-90 transition-opacity shadow-lg mt-6"
              >
                다음 단계 <i className="fas fa-arrow-right ml-2"></i>
              </button>

              {/* SNS 로그인 */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white dark:bg-gray-800 text-gray-500">또는 SNS로 간편 가입</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <i className="fab fa-google text-red-500 text-lg"></i>
                  <span className="text-sm text-gray-700 dark:text-gray-300 hidden sm:inline">Google</span>
                </button>
                <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <i className="fab fa-kakaotalk text-yellow-500 text-lg"></i>
                  <span className="text-sm text-gray-700 dark:text-gray-300 hidden sm:inline">카카오</span>
                </button>
                <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <i className="fab fa-naver text-green-500 text-lg"></i>
                  <span className="text-sm text-gray-700 dark:text-gray-300 hidden sm:inline">네이버</span>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                <i className="fas fa-id-card text-purple-500"></i>
                개인 정보 입력
              </h2>

              {/* 전화번호 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  전화번호 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <i className="fas fa-phone absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="010-1234-5678"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                      errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 dark:border-gray-600 focus:ring-blue-500'
                    } bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-xs mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.phone}</p>}
              </div>

              {/* 생년월일 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  생년월일 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <i className="fas fa-calendar absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="date"
                    value={formData.birth}
                    onChange={(e) => handleChange('birth', e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                      errors.birth ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 dark:border-gray-600 focus:ring-blue-500'
                    } bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                  />
                </div>
                {errors.birth && <p className="text-red-500 text-xs mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.birth}</p>}
              </div>

              {/* 성별 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  성별 <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleChange('gender', 'male')}
                    className={`flex-1 py-3 rounded-xl border-2 font-medium transition-all flex items-center justify-center gap-2 ${
                      formData.gender === 'male'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-500'
                        : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:border-gray-300'
                    }`}
                  >
                    <i className="fas fa-mars"></i> 남성
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChange('gender', 'female')}
                    className={`flex-1 py-3 rounded-xl border-2 font-medium transition-all flex items-center justify-center gap-2 ${
                      formData.gender === 'female'
                        ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20 text-pink-500'
                        : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:border-gray-300'
                    }`}
                  >
                    <i className="fas fa-venus"></i> 여성
                  </button>
                </div>
                {errors.gender && <p className="text-red-500 text-xs mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.gender}</p>}
              </div>

              {/* 약관 동의 */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreed}
                    onChange={(e) => {
                      handleChange('agreed', e.target.checked);
                    }}
                    className="mt-1 w-4 h-4 text-blue-500 rounded border-gray-300 focus:ring-blue-500"
                  />
                  <div className="text-sm text-gray-700 dark:text-gray-300">
                    <p className="font-medium mb-1">이용약관 및 개인정보 수집에 동의합니다. <span className="text-red-500">*</span></p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      수집된 개인정보는 서비스 이용 및 고객 지원 목적으로 활용됩니다.
                      <a href="#" className="text-blue-500 hover:underline ml-1">자세히 보기 →</a>
                    </p>
                  </div>
                </label>
                {errors.agreed && <p className="text-red-500 text-xs mt-2"><i className="fas fa-exclamation-circle mr-1"></i>{errors.agreed}</p>}
              </div>

              {/* 버튼 */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 border-2 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3.5 rounded-xl font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <i className="fas fa-arrow-left mr-2"></i>이전
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-[2] bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3.5 rounded-xl font-bold hover:opacity-90 transition-opacity shadow-lg"
                >
                  가입하기 <i className="fas fa-check ml-2"></i>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 로그인 링크 */}
        <p className="text-center text-gray-500 dark:text-gray-400 mt-6">
          이미 계정이 있으신가요?{' '}
          <button className="text-blue-500 font-medium hover:underline">로그인</button>
        </p>
      </div>
    </div>
  );
}
