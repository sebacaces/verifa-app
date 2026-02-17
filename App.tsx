import React, { useState } from 'react';
import { Screen, LoanData } from './types';
import { AuthProvider, useAuth } from './context/AuthContext';
import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth'; // Direct import or use context if available
import { auth, db } from './firebase'; // Import auth for direct usage in registration
import { doc, setDoc } from 'firebase/firestore';
import Dashboard from './screens/Dashboard';
import Wallet from './screens/Wallet';
import NewLoan from './screens/NewLoan';
import ContractReview from './screens/ContractReview';
import BorrowerReview from './screens/BorrowerReview';
import LoanConfirmation from './screens/LoanConfirmation';
import Notifications from './screens/Notifications';
import Profile from './screens/Profile';
import Settings from './screens/Settings';
import ProfileSettings from './screens/ProfileSettings';
import Account from './screens/Account';
import Security from './screens/Security';
import PrivacyData from './screens/PrivacyData';
import BankAccounts from './screens/BankAccounts';
import AddBankAccount from './screens/AddBankAccount';
import EditBankAccount from './screens/EditBankAccount';
import CardLinkedSuccess from './screens/CardLinkedSuccess';
import ChangePassword from './screens/ChangePassword';
import PasswordSuccess from './screens/PasswordSuccess';
import ForgotPassword from './screens/ForgotPassword';
import VerifyCode from './screens/VerifyCode';
import ResetPassword from './screens/ResetPassword';
import VerifyPhone from './screens/VerifyPhone';
import LoanDetails from './screens/LoanDetails';
import TransactionHistory from './screens/TransactionHistory';
import LoansAndAgreements from './screens/LoansAndAgreements';
import DocumentRepository from './screens/DocumentRepository';
import ComplianceCertificates from './screens/ComplianceCertificates';
import FeesAndCommissions from './screens/FeesAndCommissions';
import FeeHistory from './screens/FeeHistory';
import NotificationSettings from './screens/NotificationSettings';
import AdvancedSettings from './screens/AdvancedSettings';
import NegotiationPreferences from './screens/NegotiationPreferences';
import PersonalLimits from './screens/PersonalLimits';
import BlockManagement from './screens/BlockManagement';
import SupportHelp from './screens/SupportHelp';
import PoliciesLegal from './screens/PoliciesLegal';
import TermsConditions from './screens/TermsConditions';
import PrivacyPolicy from './screens/PrivacyPolicy';
import BaseLoanContract from './screens/BaseLoanContract';
import AppInfo from './screens/AppInfo';
import DebtManagement from './screens/DebtManagement';
import ConfirmPaymentNotification from './screens/ConfirmPaymentNotification';
import WaitingNotification from './screens/WaitingNotification';
import VerifyExternalPayment from './screens/VerifyExternalPayment';
import VerifyPartialPayment from './screens/VerifyPartialPayment';
import CorrectionSentSuccess from './screens/CorrectionSentSuccess';
import DebtorCorrectionPayment from './screens/DebtorCorrectionPayment';
import PendingActions from './screens/PendingActions';
import Community from './screens/Community';
import ReceptionConfirmed from './screens/ReceptionConfirmed';
import LoanRepayment from './screens/LoanRepayment';
import Login from './screens/Login';
import RegisterStep1 from './screens/RegisterStep1';
import RegisterStep2 from './screens/RegisterStep2';
import RegisterStep3 from './screens/RegisterStep3';
import RegisterSuccess from './screens/RegisterSuccess';
import BottomNav from './components/BottomNav';

const AppContent: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.LOGIN);
  const [historyBackTarget, setHistoryBackTarget] = useState<Screen>(Screen.WALLET);
  const [selectedLoanId, setSelectedLoanId] = useState<string | null>(null);
  const [pendingLoanData, setPendingLoanData] = useState<LoanData | null>(null);

  // Estado para capturar datos de pago
  const [repaymentContext, setRepaymentContext] = useState({
    isPartial: false,
    amount: '0.00'
  });

  // Estado para corrección de monto faltante
  // Estado para corrección de monto faltante
  const [missingAmountContext, setMissingAmountContext] = useState('0.00');

  // Registration Data State
  const [registrationData, setRegistrationData] = useState({
    email: '',
    password: '',
    fullName: '',
    rut: '',
    username: ''
  });

  const { currentUser, loading: authLoading, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      // No navegamos manualmente.
      // onAuthStateChanged se encargará.
    } catch (error) {
      console.error("Logout error:", error);
      alert("Ocurrió un problema al cerrar sesión. Intenta nuevamente.");
    }
  };





  // Auth Protection Logic
  React.useEffect(() => {
    if (authLoading) return;

    const publicScreens = [
      Screen.LOGIN,
      Screen.REGISTER_STEP_1,
      Screen.REGISTER_STEP_2,
      Screen.REGISTER_STEP_3,
      Screen.REGISTER_SUCCESS,
      Screen.FORGOT_PASSWORD,
      Screen.VERIFY_CODE,
      Screen.RESET_PASSWORD
    ];


    if (!currentUser && !publicScreens.includes(currentScreen)) {
      setCurrentScreen(Screen.LOGIN);
    }

    // Redirect to dashboard if logged in and trying to access public screens (optional but good UX)
    if (currentUser && (currentScreen === Screen.LOGIN || currentScreen === Screen.REGISTER_STEP_1)) {
      // Allow staying on Success screens?
      setCurrentScreen(Screen.DASHBOARD);
    }

    // Phone Verification Check
    if (currentUser && !currentUser.phoneNumber && !publicScreens.includes(currentScreen) && currentScreen !== Screen.VERIFY_PHONE) {
      // Force phone verification if not present
      // Note: For email/password signup, phone might be missing.
      setCurrentScreen(Screen.VERIFY_PHONE);
    }
  }, [currentUser, authLoading, currentScreen]);

  const updateRegistrationData = (key: string, value: string) => {
    setRegistrationData(prev => ({ ...prev, [key]: value }));
  };

  const handleRegistrationComplete = async () => {
    try {
      const { email, password, fullName, rut, username } = registrationData;
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      // Create user document in Firestore
      await setDoc(doc(db, "users", userCredential.user.uid), {
        fullName,
        rut,
        username,
        role: 'user', // Initial role
        createdAt: new Date()
      });

      // Send verification email
      await sendEmailVerification(userCredential.user);

      navigateTo(Screen.REGISTER_SUCCESS);
    } catch (error) {
      console.error("Registration Error:", error);
      alert("Registration failed: " + (error as any).message);
    }
  };

  const navigateTo = (screen: Screen, loanId?: string) => {
    setCurrentScreen(screen);
    if (loanId) setSelectedLoanId(loanId);
  };

  const navigateToHistory = (from: Screen) => {
    setHistoryBackTarget(from);
    setCurrentScreen(Screen.TRANSACTION_HISTORY);
  };

  const handleReviewLoan = (data: LoanData) => {
    setPendingLoanData(data);
    navigateTo(Screen.CONTRACT_REVIEW);
  };

  const handleBorrowerConfirm = (data: LoanData) => {
    setPendingLoanData(data);
    navigateTo(Screen.LOAN_CONFIRMATION);
  };

  const handleRepaymentConfirm = (isPartial: boolean, amount: string) => {
    setRepaymentContext({ isPartial, amount });
    navigateTo(Screen.CONFIRM_PAYMENT_NOTIFICATION);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.LOGIN:
        return (
          <Login
            onLogin={() => navigateTo(Screen.DASHBOARD)}
            onGoToRegister={() => navigateTo(Screen.REGISTER_STEP_1)}
            onForgotPassword={() => navigateTo(Screen.FORGOT_PASSWORD)}
          />
        );
      case Screen.REGISTER_STEP_1:
        return (
          <RegisterStep1
            data={registrationData}
            onChange={updateRegistrationData}
            onNext={() => navigateTo(Screen.REGISTER_STEP_2)}
            onBack={() => navigateTo(Screen.LOGIN)}
          />
        );
      case Screen.REGISTER_STEP_2:
        return (
          <RegisterStep2
            data={registrationData}
            onChange={updateRegistrationData}
            onNext={() => navigateTo(Screen.REGISTER_STEP_3)}
            onBack={() => navigateTo(Screen.REGISTER_STEP_1)}
          />
        );
      case Screen.REGISTER_STEP_3:
        return <RegisterStep3 onComplete={handleRegistrationComplete} onBack={() => navigateTo(Screen.REGISTER_STEP_2)} />;
      case Screen.REGISTER_SUCCESS:
        return <RegisterSuccess onStart={() => navigateTo(Screen.DASHBOARD)} />;
      case Screen.DASHBOARD:
        return (
          <Dashboard
            onNewLoan={() => navigateTo(Screen.NEW_LOAN)}
            onViewLoan={(id) => navigateTo(Screen.LOAN_DETAILS, id)}
            onNotifications={() => navigateTo(Screen.NOTIFICATIONS)}
            onSignBorrower={() => navigateTo(Screen.BORROWER_REVIEW)}
            onVerifyPayment={() => navigateTo(Screen.VERIFY_EXTERNAL_PAYMENT)}
            onPayCorrection={() => navigateTo(Screen.DEBTOR_CORRECTION_PAYMENT)}
            onSeeAllActions={() => navigateTo(Screen.PENDING_ACTIONS)}
          />
        );
      case Screen.NOTIFICATIONS:
        return (
          <Notifications
            onBack={() => navigateTo(Screen.DASHBOARD)}
            onAction={() => navigateTo(Screen.BORROWER_REVIEW)}
            onVerifyPayment={() => {
              navigateTo(Screen.VERIFY_PARTIAL_PAYMENT);
            }}
            onPayCorrection={() => navigateTo(Screen.DEBTOR_CORRECTION_PAYMENT)}
          />
        );
      case Screen.WALLET:
        return (
          <Wallet
            onReview={() => navigateTo(Screen.LOAN_DETAILS, '892')}
            onSeeAll={() => navigateToHistory(Screen.WALLET)}
            onNotifications={() => navigateTo(Screen.NOTIFICATIONS)}
            onPayDebt={() => navigateTo(Screen.DEBT_MANAGEMENT)}
            onDeposit={() => navigateTo(Screen.NEW_LOAN)}
          />
        );
      case Screen.NEW_LOAN:
        return <NewLoan onBack={() => navigateTo(Screen.DASHBOARD)} onReview={handleReviewLoan} />;
      case Screen.CONTRACT_REVIEW:
        return <ContractReview data={pendingLoanData!} onBack={() => navigateTo(Screen.NEW_LOAN)} onConfirm={() => navigateTo(Screen.LOAN_CONFIRMATION)} />;
      case Screen.BORROWER_REVIEW:
        return <BorrowerReview onBack={() => navigateTo(Screen.DASHBOARD)} onConfirm={handleBorrowerConfirm} />;
      case Screen.LOAN_CONFIRMATION:
        return <LoanConfirmation data={pendingLoanData!} onDone={() => navigateTo(Screen.DASHBOARD)} />;
      case Screen.PROFILE:
        return <Profile onBack={() => navigateTo(Screen.DASHBOARD)} onSettings={() => navigateTo(Screen.SETTINGS)} />;
      case Screen.COMMUNITY:
        return (
          <Community
            onBack={() => navigateTo(Screen.DASHBOARD)}
            onViewProfile={(userId) => navigateTo(Screen.PROFILE)}
          />
        );
      case Screen.SETTINGS:
        return <Settings
          onBack={() => navigateTo(Screen.PROFILE)}
          onLogout={handleLogout}
          onProfileClick={() => navigateTo(Screen.PROFILE_SETTINGS)}
          onAccountClick={() => navigateTo(Screen.ACCOUNT)}
          onSecurityClick={() => navigateTo(Screen.SECURITY)}
          onPrivacyClick={() => navigateTo(Screen.PRIVACY_DATA)}
          onBankAccountsClick={() => navigateTo(Screen.BANK_ACCOUNTS)}
          onLoansClick={() => navigateTo(Screen.LOANS_AND_AGREEMENTS)}
          onFeesClick={() => navigateTo(Screen.FEES_AND_COMMISSIONS)}
          onNotificationSettingsClick={() => navigateTo(Screen.NOTIFICATION_SETTINGS)}
          onAdvancedSettingsClick={() => navigateTo(Screen.ADVANCED_SETTINGS)}
          onSupportClick={() => navigateTo(Screen.SUPPORT_HELP)}
          onPoliciesClick={() => navigateTo(Screen.POLICIES_LEGAL)}
          onAppInfoClick={() => navigateTo(Screen.APP_INFO)}
        />;
      case Screen.PROFILE_SETTINGS:
        return <ProfileSettings onBack={() => navigateTo(Screen.SETTINGS)} onSave={() => navigateTo(Screen.SETTINGS)} onLogout={handleLogout}
        />;
      case Screen.ACCOUNT:
        return <Account onBack={() => navigateTo(Screen.SETTINGS)} />;
      case Screen.SECURITY:
        return <Security onBack={() => navigateTo(Screen.SETTINGS)} onChangePassword={() => navigateTo(Screen.CHANGE_PASSWORD)} />;
      case Screen.PRIVACY_DATA:
        return <PrivacyData onBack={() => navigateTo(Screen.SETTINGS)} />;
      case Screen.BANK_ACCOUNTS:
        return (
          <BankAccounts
            onBack={() => navigateTo(Screen.SETTINGS)}
            onAddAccount={() => navigateTo(Screen.ADD_BANK_ACCOUNT)}
            onEditAccount={() => navigateTo(Screen.EDIT_BANK_ACCOUNT)}
            onViewHistory={() => navigateToHistory(Screen.BANK_ACCOUNTS)}
          />
        );
      case Screen.ADD_BANK_ACCOUNT:
        return <AddBankAccount onBack={() => navigateTo(Screen.BANK_ACCOUNTS)} onSave={() => navigateTo(Screen.CARD_LINKED_SUCCESS)} />;
      case Screen.EDIT_BANK_ACCOUNT:
        return <EditBankAccount onBack={() => navigateTo(Screen.BANK_ACCOUNTS)} onSave={() => navigateTo(Screen.BANK_ACCOUNTS)} />;
      case Screen.CARD_LINKED_SUCCESS:
        return <CardLinkedSuccess onReturn={() => navigateTo(Screen.SETTINGS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.CHANGE_PASSWORD:
        return (
          <ChangePassword
            onBack={() => navigateTo(Screen.SECURITY)}
            onUpdate={() => navigateTo(Screen.PASSWORD_SUCCESS)}
            onForgotPassword={() => navigateTo(Screen.FORGOT_PASSWORD)}
          />
        );
      case Screen.PASSWORD_SUCCESS:
        return <PasswordSuccess onReturn={() => navigateTo(Screen.SETTINGS)} />;
      case Screen.FORGOT_PASSWORD:
        return <ForgotPassword onBack={() => navigateTo(Screen.LOGIN)} onSendCode={() => navigateTo(Screen.VERIFY_CODE)} />;
      case Screen.VERIFY_CODE:
        return <VerifyCode onBack={() => navigateTo(Screen.FORGOT_PASSWORD)} onVerify={() => navigateTo(Screen.RESET_PASSWORD)} />;
      case Screen.RESET_PASSWORD:
        return <ResetPassword onBack={() => navigateTo(Screen.VERIFY_CODE)} onReset={() => navigateTo(Screen.PASSWORD_SUCCESS)} />;
      case Screen.VERIFY_PHONE:
        return <VerifyPhone onBack={() => navigateTo(Screen.LOGIN)} onVerify={() => navigateTo(Screen.DASHBOARD)} />;
      case Screen.LOAN_DETAILS:
        return <LoanDetails id={selectedLoanId || 'L-99283'} onBack={() => navigateTo(Screen.DASHBOARD)} />;
      case Screen.TRANSACTION_HISTORY:
        return <TransactionHistory onBack={() => navigateTo(historyBackTarget)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.LOANS_AND_AGREEMENTS:
        return (
          <LoansAndAgreements
            onBack={() => navigateTo(Screen.SETTINGS)}
            onNavigate={(s) => navigateTo(s)}
            onSeeAllHistory={() => navigateToHistory(Screen.LOANS_AND_AGREEMENTS)}
            onOpenDocs={() => navigateTo(Screen.DOCUMENT_REPOSITORY)}
            onOpenCertificates={() => navigateTo(Screen.COMPLIANCE_CERTIFICATES)}
          />
        );
      case Screen.DOCUMENT_REPOSITORY:
        return <DocumentRepository onBack={() => navigateTo(Screen.LOANS_AND_AGREEMENTS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.COMPLIANCE_CERTIFICATES:
        return <ComplianceCertificates onBack={() => navigateTo(Screen.LOANS_AND_AGREEMENTS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.FEES_AND_COMMISSIONS:
        return <FeesAndCommissions onBack={() => navigateTo(Screen.SETTINGS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.FEE_HISTORY:
        return <FeeHistory onBack={() => navigateTo(Screen.FEES_AND_COMMISSIONS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.NOTIFICATION_SETTINGS:
        return <NotificationSettings onBack={() => navigateTo(Screen.SETTINGS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.ADVANCED_SETTINGS:
        return <AdvancedSettings onBack={() => navigateTo(Screen.SETTINGS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.NEGOTIATION_PREFERENCES:
        return <NegotiationPreferences onBack={() => navigateTo(Screen.ADVANCED_SETTINGS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.PERSONAL_LIMITS:
        return <PersonalLimits onBack={() => navigateTo(Screen.ADVANCED_SETTINGS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.BLOCK_MANAGEMENT:
        return <BlockManagement onBack={() => navigateTo(Screen.ADVANCED_SETTINGS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.SUPPORT_HELP:
        return <SupportHelp onBack={() => navigateTo(Screen.SETTINGS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.POLICIES_LEGAL:
        return (
          <PoliciesLegal
            onBack={() => navigateTo(Screen.SETTINGS)}
            onNavigate={(s) => navigateTo(s)}
            onTermsClick={() => navigateTo(Screen.TERMS_CONDITIONS)}
            onPrivacyPolicyClick={() => navigateTo(Screen.PRIVACY_POLICY)}
            onBaseContractClick={() => navigateTo(Screen.BASE_LOAN_CONTRACT)}
          />
        );
      case Screen.TERMS_CONDITIONS:
        return <TermsConditions onBack={() => navigateTo(Screen.POLICIES_LEGAL)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.PRIVACY_POLICY:
        return <PrivacyPolicy onBack={() => navigateTo(Screen.POLICIES_LEGAL)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.BASE_LOAN_CONTRACT:
        return <BaseLoanContract onBack={() => navigateTo(Screen.POLICIES_LEGAL)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.APP_INFO:
        return <AppInfo onBack={() => navigateTo(Screen.SETTINGS)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.DEBT_MANAGEMENT:
        return <DebtManagement onBack={() => navigateTo(Screen.WALLET)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.CONFIRM_PAYMENT_NOTIFICATION:
        return (
          <ConfirmPaymentNotification
            isPartial={repaymentContext.isPartial}
            amount={repaymentContext.amount}
            onBack={() => navigateTo(Screen.LOAN_REPAYMENT)}
            onConfirm={() => navigateTo(Screen.WAITING_NOTIFICATION)}
          />
        );
      case Screen.WAITING_NOTIFICATION:
        return <WaitingNotification onReturn={() => navigateTo(Screen.DASHBOARD)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.VERIFY_EXTERNAL_PAYMENT:
        return <VerifyExternalPayment onBack={() => navigateTo(Screen.DASHBOARD)} onConfirm={() => navigateTo(Screen.RECEPTION_CONFIRMED)} />;
      case Screen.VERIFY_PARTIAL_PAYMENT:
        return (
          <VerifyPartialPayment
            onBack={() => navigateTo(Screen.DASHBOARD)}
            onConfirm={() => navigateTo(Screen.RECEPTION_CONFIRMED)}
            onCorrectionSent={(amount) => {
              setMissingAmountContext(amount);
              navigateTo(Screen.CORRECTION_SENT_SUCCESS);
            }}
          />
        );
      case Screen.CORRECTION_SENT_SUCCESS:
        return (
          <CorrectionSentSuccess
            missingAmount={missingAmountContext}
            onReturn={() => navigateTo(Screen.DASHBOARD)}
            onNavigate={(s) => navigateTo(s)}
          />
        );
      case Screen.DEBTOR_CORRECTION_PAYMENT:
        return (
          <DebtorCorrectionPayment
            onBack={() => navigateTo(Screen.DASHBOARD)}
            onConfirm={() => navigateTo(Screen.RECEPTION_CONFIRMED)}
          />
        );
      case Screen.PENDING_ACTIONS:
        return (
          <PendingActions
            onBack={() => navigateTo(Screen.DASHBOARD)}
            onAction={(type) => {
              if (type === 'settle') navigateTo(Screen.DEBTOR_CORRECTION_PAYMENT);
              else if (type === 'verify') navigateTo(Screen.VERIFY_EXTERNAL_PAYMENT);
              else if (type === 'sign') navigateTo(Screen.BORROWER_REVIEW);
              else alert('Función de actualización aún no disponible.');
            }}
          />
        );
      case Screen.RECEPTION_CONFIRMED:
        return <ReceptionConfirmed onReturn={() => navigateTo(Screen.DASHBOARD)} onNavigate={(s) => navigateTo(s)} />;
      case Screen.LOAN_REPAYMENT:
        return (
          <LoanRepayment
            onBack={() => navigateTo(Screen.DEBT_MANAGEMENT)}
            onConfirm={handleRepaymentConfirm}
            onNavigate={(s) => navigateTo(s)}
          />
        );
      default:
        return <Login onLogin={() => navigateTo(Screen.DASHBOARD)} onGoToRegister={() => navigateTo(Screen.REGISTER_STEP_1)} onForgotPassword={() => navigateTo(Screen.FORGOT_PASSWORD)} />;
    }
  };

  const hideNavScreens = [
    Screen.LOGIN,
    Screen.REGISTER_STEP_1,
    Screen.REGISTER_STEP_2,
    Screen.REGISTER_STEP_3,
    Screen.REGISTER_SUCCESS,
    Screen.NEW_LOAN,
    Screen.CONTRACT_REVIEW,
    Screen.BORROWER_REVIEW,
    Screen.LOAN_CONFIRMATION,
    Screen.LOAN_DETAILS,
    Screen.NOTIFICATIONS,
    Screen.SETTINGS,
    Screen.PROFILE_SETTINGS,
    Screen.ACCOUNT,
    Screen.SECURITY,
    Screen.PRIVACY_DATA,
    Screen.BANK_ACCOUNTS,
    Screen.ADD_BANK_ACCOUNT,
    Screen.EDIT_BANK_ACCOUNT,
    Screen.CARD_LINKED_SUCCESS,
    Screen.CHANGE_PASSWORD,
    Screen.PASSWORD_SUCCESS,
    Screen.FORGOT_PASSWORD,
    Screen.TRANSACTION_HISTORY,
    Screen.LOANS_AND_AGREEMENTS,
    Screen.DOCUMENT_REPOSITORY,
    Screen.COMPLIANCE_CERTIFICATES,
    Screen.FEES_AND_COMMISSIONS,
    Screen.FEE_HISTORY,
    Screen.NOTIFICATION_SETTINGS,
    Screen.ADVANCED_SETTINGS,
    Screen.NEGOTIATION_PREFERENCES,
    Screen.PERSONAL_LIMITS,
    Screen.BLOCK_MANAGEMENT,
    Screen.SUPPORT_HELP,
    Screen.POLICIES_LEGAL,
    Screen.TERMS_CONDITIONS,
    Screen.PRIVACY_POLICY,
    Screen.BASE_LOAN_CONTRACT,
    Screen.APP_INFO,
    Screen.DEBT_MANAGEMENT,
    Screen.CONFIRM_PAYMENT_NOTIFICATION,
    Screen.WAITING_NOTIFICATION,
    Screen.VERIFY_EXTERNAL_PAYMENT,
    Screen.VERIFY_PARTIAL_PAYMENT,
    Screen.CORRECTION_SENT_SUCCESS,
    Screen.DEBTOR_CORRECTION_PAYMENT,
    Screen.PENDING_ACTIONS,
    Screen.RECEPTION_CONFIRMED,
    Screen.LOAN_REPAYMENT
  ];
  const showNav = !hideNavScreens.includes(currentScreen);

  return (
    <div className="flex flex-col min-h-screen max-w-[430px] mx-auto bg-background-dark border-x border-slate-800 relative shadow-2xl overflow-x-hidden font-display text-white">
      <main className="flex-1 overflow-y-auto no-scrollbar">
        {renderScreen()}
      </main>
      {showNav && (
        <BottomNav
          activeScreen={currentScreen}
          onNavigate={navigateTo}
          onAdd={() => navigateTo(Screen.NEW_LOAN)}
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;