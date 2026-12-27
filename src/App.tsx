import { useState } from 'react';

type OSType = 'windows' | 'macos' | 'linux';

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="ml-2 px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded transition-colors flex items-center gap-1 shrink-0"
    >
      {copied ? (
        <>
          <i className="fas fa-check"></i> 복사됨!
        </>
      ) : (
        <>
          <i className="fas fa-copy"></i> 복사
        </>
      )}
    </button>
  );
}

function CommandBlock({ command, description }: { command: string; description?: string }) {
  return (
    <div className="my-3">
      {description && <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{description}</p>}
      <div className="flex items-center bg-gray-900 text-green-400 rounded-lg p-3 font-mono text-sm overflow-x-auto">
        <span className="text-gray-500 mr-2 select-none">$</span>
        <code className="flex-1">{command}</code>
        <CopyButton text={command} />
      </div>
    </div>
  );
}

function StepCard({
  number,
  title,
  children,
  tip,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
  tip?: string;
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
          {number}
        </div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">{title}</h3>
      </div>
      <div className="pl-2">{children}</div>
      {tip && (
        <div className="mt-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-3 rounded">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            <i className="fas fa-lightbulb mr-1"></i> <strong>팁:</strong> {tip}
          </p>
        </div>
      )}
    </div>
  );
}

function WindowsGuide() {
  return (
    <div>
      <StepCard number={1} title="winget으로 설치 (추천)" tip="winget이 없다면 Microsoft Store에서 'App Installer'를 검색해서 설치하세요.">
        <p className="text-gray-700 dark:text-gray-300 mb-2">
          Windows 터미널(또는 PowerShell)을 열고 아래 명령어를 입력하세요:
        </p>
        <CommandBlock command="winget install --id GitHub.cli" />
      </StepCard>

      <StepCard number={2} title="설치 확인" tip="새 터미널 창을 열어야 gh 명령어를 인식할 수 있어요!">
        <p className="text-gray-700 dark:text-gray-300 mb-2">
          설치가 끝난 후, <strong>새 터미널 창</strong>을 열고:
        </p>
        <CommandBlock command="gh --version" description="버전이 나오면 성공적으로 설치된 거예요!" />
      </StepCard>
    </div>
  );
}

function MacGuide() {
  return (
    <div>
      <StepCard number={1} title="Homebrew로 설치 (추천)" tip="Homebrew가 설치되어 있지 않다면 터미널에 아래를 먼저 실행: /bin/bash -c &quot;$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)&quot;">
        <p className="text-gray-700 dark:text-gray-300 mb-2">
          터미널(Terminal)을 열고 아래 명령어를 입력하세요:
        </p>
        <CommandBlock command="brew install gh" />
      </StepCard>

      <StepCard number={2} title="설치 확인">
        <p className="text-gray-700 dark:text-gray-300 mb-2">
          설치가 완료되면 확인합니다:
        </p>
        <CommandBlock command="gh --version" description="버전 정보가 나오면 성공!" />
      </StepCard>
    </div>
  );
}

function LinuxGuide() {
  return (
    <div>
      <StepCard number={1} title="Ubuntu/Debian에 설치">
        <p className="text-gray-700 dark:text-gray-300 mb-2">
          터미널을 열고 아래 명령어들을 순서대로 입력하세요:
        </p>
        <CommandBlock
          command='curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg'
          description="1단계: GitHub의 공식 키 추가"
        />
        <CommandBlock
          command='echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null'
          description="2단계: 저장소 추가"
        />
        <CommandBlock command="sudo apt update && sudo apt install gh -y" description="3단계: 설치 실행" />
      </StepCard>

      <StepCard number={2} title="설치 확인">
        <CommandBlock command="gh --version" />
      </StepCard>
    </div>
  );
}

export default function App() {
  const [os, setOs] = useState<OSType>('windows');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-900 dark:bg-gray-700 rounded-full mb-4">
            <i className="fab fa-github text-white text-4xl"></i>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-2">
            GitHub CLI (gh) 설치 & 로그인 가이드
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            초보자도 쉽게 따라할 수 있는 단계별 안내 🚀
          </p>
        </div>

        {/* OS Selector */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {([
            { id: 'windows' as OSType, label: 'Windows', icon: 'fab fa-windows' },
            { id: 'macos' as OSType, label: 'macOS', icon: 'fab fa-apple' },
            { id: 'linux' as OSType, label: 'Linux', icon: 'fab fa-linux' },
          ]).map((item) => (
            <button
              key={item.id}
              onClick={() => setOs(item.id)}
              className={`px-5 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
                os === item.id
                  ? 'bg-blue-500 text-white shadow-lg scale-105'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 shadow'
              }`}
            >
              <i className={item.icon}></i>
              {item.label}
            </button>
          ))}
        </div>

        {/* Part 1: Installation */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              PART 1
            </span>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">설치하기</h2>
          </div>
          {os === 'windows' && <WindowsGuide />}
          {os === 'macos' && <MacGuide />}
          {os === 'linux' && <LinuxGuide />}
        </div>

        {/* Part 2: Login */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              PART 2
            </span>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">GitHub 계정으로 로그인하기</h2>
          </div>

          <StepCard number={1} title="로그인 명령어 실행" tip="터미널에서 아래 명령어를 복사해서 붙여넣으세요!">
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              터미널을 열고 아래 명령어를 입력하세요:
            </p>
            <CommandBlock command="gh auth login" />
          </StepCard>

          <StepCard number={2} title="계정 유형 선택">
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              아래와 같은 질문이 나오면 <strong>화살표 키 ↑↓</strong>로 선택하고 <strong>Enter</strong>를 누르세요:
            </p>
            <div className="bg-gray-900 text-gray-300 rounded-lg p-4 font-mono text-sm space-y-1">
              <p>? What account do you want to log into?</p>
              <p className="text-green-400">❯ GitHub.com ← 이걸 선택하세요!</p>
              <p>&nbsp; GitHub Enterprise Server</p>
            </div>
          </StepCard>

          <StepCard number={3} title="인증 방식 선택">
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              다음 질문에서는 <strong>HTTPS</strong>를 선택하세요:
            </p>
            <div className="bg-gray-900 text-gray-300 rounded-lg p-4 font-mono text-sm space-y-1">
              <p>? What is your preferred protocol for Git operations on this host?</p>
              <p className="text-green-400">❯ HTTPS ← 이걸 선택하세요!</p>
              <p>&nbsp; SSH</p>
            </div>
          </StepCard>

          <StepCard number={4} title="Git 자격 증명 설정">
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              Git 자격 증명을 gh로 설정할지 물어봅니다:
            </p>
            <div className="bg-gray-900 text-gray-300 rounded-lg p-4 font-mono text-sm space-y-1">
              <p>? Authenticate Git with your GitHub credentials?</p>
              <p className="text-green-400">❯ Yes ← Yes를 선택하세요!</p>
              <p>&nbsp; No</p>
            </div>
          </StepCard>

          <StepCard number={5} title="로그인 방법 선택" tip="브라우저 로그인이 가장 쉬워요!">
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              로그인 방법을 선택합니다:
            </p>
            <div className="bg-gray-900 text-gray-300 rounded-lg p-4 font-mono text-sm space-y-1">
              <p>? How would you like to authenticate GitHub CLI?</p>
              <p className="text-green-400">❯ Login with a web browser ← 추천! 이걸 선택하세요!</p>
              <p>&nbsp; Paste an authentication token</p>
            </div>
          </StepCard>

          <StepCard number={6} title="브라우저에서 인증 완료" tip="브라우저가 자동으로 열려요! GitHub에 로그인되어 있는지 확인하세요.">
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              터미널에 <strong>일회용 코드</strong>가 표시됩니다:
            </p>
            <div className="bg-gray-900 text-gray-300 rounded-lg p-4 font-mono text-sm">
              <p>! First copy your one-time code: <span className="text-yellow-400 font-bold">XXXX-XXXX</span></p>
              <p>Press Enter to open github.com in your browser...</p>
            </div>
            <div className="mt-4 space-y-2">
              <p className="text-gray-700 dark:text-gray-300">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-xs font-bold mr-2">1</span>
                코드를 <strong>복사</strong>하세요 (Ctrl+C)
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-xs font-bold mr-2">2</span>
                <strong>Enter</strong>를 누르면 브라우저가 열립니다
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-xs font-bold mr-2">3</span>
                브라우저에서 코드를 <strong>붙여넣기</strong> (Ctrl+V)
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-xs font-bold mr-2">4</span>
                <strong>Authorize</strong> 버튼을 클릭하세요
              </p>
            </div>
          </StepCard>

          <StepCard number={7} title="로그인 성공 확인!">
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              터미널로 돌아와서 아래 명령어로 확인하세요:
            </p>
            <CommandBlock command="gh auth status" />
            <p className="text-gray-700 dark:text-gray-300 mt-3">
              아래처럼 나오면 성공입니다 🎉:
            </p>
            <div className="bg-gray-900 text-green-400 rounded-lg p-4 font-mono text-sm">
              <p>✓ Logged in to github.com as <span className="text-yellow-400">your-username</span></p>
            </div>
          </StepCard>
        </div>

        {/* Success Banner */}
        <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-xl p-6 text-white text-center shadow-lg">
          <i className="fas fa-check-circle text-4xl mb-3"></i>
          <h3 className="text-xl font-bold mb-2">축하합니다! 🎊</h3>
          <p className="text-white/90">
            GitHub CLI 설치와 로그인이 완료되었어요!<br />
            이제 <code className="bg-white/20 px-2 py-0.5 rounded">gh</code> 명령어로 GitHub를 편하게 사용할 수 있습니다.
          </p>
        </div>

        {/* Useful Commands */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <i className="fas fa-terminal text-blue-500"></i> 자주 사용하는 명령어
          </h3>
          <div className="space-y-3">
            <CommandBlock command="gh repo clone 소유자/저장소명" description="저장소 복제하기" />
            <CommandBlock command="gh repo create" description="새 저장소 만들기" />
            <CommandBlock command="gh pr list" description="Pull Request 목록 보기" />
            <CommandBlock command="gh issue list" description="이슈 목록 보기" />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 dark:text-gray-400 text-sm">
          <p>문제가 있으면 <a href="https://cli.github.com/manual/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">공식 문서</a>를 참고하세요.</p>
        </div>
      </div>
    </div>
  );
}
