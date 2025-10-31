import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation } from "wouter";
import { Lock, CheckCircle, XCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function ResetPassword() {
  const [, setLocation] = useLocation();
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [hasSecurityQuestion, setHasSecurityQuestion] = useState(false);
  const [securityQuestion, setSecurityQuestion] = useState("");
  const [securityAnswer, setSecurityAnswer] = useState("");

  const verifyTokenQuery = trpc.auth.verifyResetToken.useQuery(
    { token },
    { enabled: !!token, retry: false }
  );
  const resetPasswordMutation = trpc.auth.resetPassword.useMutation();

  useEffect(() => {
    // Get token from URL
    const params = new URLSearchParams(window.location.search);
    const tokenParam = params.get("token");
    
    if (!tokenParam) {
      toast.error("無效的重設連結");
      setIsVerifying(false);
      return;
    }

    setToken(tokenParam);
  }, []);

  useEffect(() => {
    if (verifyTokenQuery.data) {
      setTokenValid(true);
      setUserEmail(verifyTokenQuery.data.email || "");
      setHasSecurityQuestion(verifyTokenQuery.data.hasSecurityQuestion || false);
      setSecurityQuestion(verifyTokenQuery.data.securityQuestion || "");
      setIsVerifying(false);
    } else if (verifyTokenQuery.error) {
      setTokenValid(false);
      setIsVerifying(false);
      toast.error("重設連結無效或已過期");
    }
  }, [verifyTokenQuery.data, verifyTokenQuery.error]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newPassword || !confirmPassword) {
      toast.error("請填寫所有欄位");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("密碼長度至少需要 6 個字元");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("密碼與確認密碼不符");
      return;
    }

    if (hasSecurityQuestion && !securityAnswer) {
      toast.error("請回答安全問題");
      return;
    }

    setIsLoading(true);
    try {
      await resetPasswordMutation.mutateAsync({
        token,
        newPassword,
        securityAnswer: hasSecurityQuestion ? securityAnswer : undefined,
      });
      
      setResetSuccess(true);
      toast.success("密碼重設成功!");
    } catch (error: any) {
      toast.error(error.message || "重設失敗,請稍後再試");
    } finally {
      setIsLoading(false);
    }
  };

  if (isVerifying) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">驗證重設連結...</p>
        </div>
      </div>
    );
  }

  if (!tokenValid) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <div className="w-full max-w-md relative z-10">
          <Card className="bg-background/40 backdrop-blur-sm border-destructive/20">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-destructive/20 rounded-full flex items-center justify-center mb-4">
                <XCircle className="w-8 h-8 text-destructive" />
              </div>
              <CardTitle className="text-2xl">連結無效</CardTitle>
              <CardDescription>
                此重設密碼連結無效或已過期
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg text-sm space-y-2">
                <p>可能的原因:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>連結已超過 1 小時有效期限</li>
                  <li>連結已被使用過</li>
                  <li>連結格式不正確</li>
                </ul>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setLocation("/forgot-password")}
                >
                  重新申請
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => setLocation("/login")}
                >
                  返回登入
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (resetSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <div className="w-full max-w-md relative z-10">
          <Card className="bg-background/40 backdrop-blur-sm border-green-500/20">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <CardTitle className="text-2xl">密碼重設成功!</CardTitle>
              <CardDescription>
                您現在可以使用新密碼登入了
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-primary via-purple-500 to-orange-500 hover:opacity-90 transition-opacity"
                onClick={() => setLocation("/login")}
              >
                前往登入
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl sm:text-3xl">重設密碼</CardTitle>
            <CardDescription>
              為 <strong>{userEmail}</strong> 設定新密碼
            </CardDescription>
          </CardHeader>

          <CardContent className="px-4 sm:px-6">
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div className="space-y-2">
                <Label htmlFor="newPassword">
                  <Lock className="w-4 h-4 inline mr-2" />
                  新密碼 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="newPassword"
                  type="password"
                  placeholder="至少 6 個字元"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={6}
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">
                  <Lock className="w-4 h-4 inline mr-2" />
                  確認新密碼 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="再次輸入新密碼"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>

              {/* Security Question Verification */}
              {hasSecurityQuestion && (
                <div className="space-y-2">
                  <Label htmlFor="securityAnswer">
                    🔐 安全問題 <span className="text-destructive">*</span>
                  </Label>
                  <div className="bg-muted/50 p-3 rounded-md mb-2">
                    <p className="text-sm font-medium">{securityQuestion}</p>
                  </div>
                  <Input
                    id="securityAnswer"
                    type="text"
                    placeholder="請輸入答案 (不區分大小寫)"
                    value={securityAnswer}
                    onChange={(e) => setSecurityAnswer(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                  <p className="text-xs text-muted-foreground">
                    💡 請回答您註冊時設定的安全問題答案
                  </p>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-primary via-purple-500 to-orange-500 hover:opacity-90 transition-opacity"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                    重設中...
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5 mr-2" />
                    重設密碼
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
