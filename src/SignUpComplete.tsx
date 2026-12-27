import { UserData } from './SignUpPage';

interface SignUpCompleteProps {
  userData: UserData;
  onGoHome: () => void;
}

export default function SignUpComplete({ userData, onGoHome }: SignUpCompleteProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-8 px-4">
      <div className="max-w-md w-full text-center">
        {/* 성공 애니메이션 */}
        <div className="relative mb-8">
          <div className="w-28 h-28 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-500/30 animate-bounce">
            <i className="fas fa-check text-white text-5xl"></i>
          </div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2">
            <span className="text-4xl">🎉</span>
          </div>
        </div>

        {/* 축하 메시지 */}
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">
          가입을 축하합니다!
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          <span className="text-blue-500 font-bold">{userData.name}</span>님, MyShop에 오신 것을 환영합니다! 🎊
        </p>

        {/* 회원 정보 요약 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8 text-left border border-gray-100 dark:border-gray-700">
          <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <i className="fas fa-id-card text-blue-500"></i>
            가입 정보 확인
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
              <span className="text-sm text-gray-500 dark:text-gray-400">이름</span>
              <span className="text-sm font-medium text-gray-800 dark:text-white">{userData.name}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
              <span className="text-sm text-gray-500 dark:text-gray-400">이메일</span>
              <span className="text-sm font-medium text-gray-800 dark:text-white">{userData.email}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
              <span className="text-sm text-gray-500 dark:text-gray-400">전화번호</span>
              <span className="text-sm font-medium text-gray-800 dark:text-white">{userData.phone}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">성별</span>
              <span className="text-sm font-medium text-gray-800 dark:text-white">
                {userData.gender === 'male' ? '남성' : '여성'}
              </span>
            </div>
          </div>
        </div>

        {/* 혜택 안내 */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-6 mb-8 border border-blue-100 dark:border-blue-800">
          <h3 className="font-bold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
            <span className="text-xl">🎁</span>
            신규 회원 혜택
          </h3>
          <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <p className="flex items-center gap-2">
              <i className="fas fa-check-circle text-green-500"></i>
              5,000원 환영 쿠폰 지급
            </p>
            <p className="flex items-center gap-2">
              <i className="fas fa-check-circle text-green-500"></i>
              첫 구매 무료배송
            </p>
            <p className="flex items-center gap-2">
              <i className="fas fa-check-circle text-green-500"></i>
              적립금 2배 이벤트 참여 자격
            </p>
          </div>
        </div>

        {/* 버튼 */}
        <div className="space-y-3">
          <button
            onClick={onGoHome}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3.5 rounded-xl font-bold hover:opacity-90 transition-opacity shadow-lg"
          >
            <i className="fas fa-shopping-bag mr-2"></i>
            쇼핑 시작하기
          </button>
          <button className="w-full border-2 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3.5 rounded-xl font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <i className="fas fa-gift mr-2"></i>
            쿠폰함 확인하기
          </button>
        </div>
      </div>
    </div>
  );
}
