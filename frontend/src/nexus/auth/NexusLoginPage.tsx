import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { StarrySky } from '@/components/ds/StarrySky'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useNexusAuth } from './NexusAuthProvider'
import { useNexusPageTitle } from '../layout/useNexusPageTitle'
import { ErrorText } from '../components/ErrorText'

export function NexusLoginPage() {
  useNexusPageTitle('Login')
  const { isAuthenticated, isLoading, login } = useNexusAuth()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      // handled by Navigate below
    }
  }, [isAuthenticated, isLoading])

  if (!isLoading && isAuthenticated) {
    return <Navigate to="/nexus" replace />
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await login(password)
    } catch {
      setError('Mot de passe incorrect')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <StarrySky fixed>
      <div className="grid min-h-svh place-items-center p-4">
      <Card className="glass w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-xl bg-secondary">
            <Lock className="size-5 text-accent" />
          </div>
          <CardTitle className="text-[32px]/10">
            <span className="text-accent">Nexus</span>
          </CardTitle>
          <CardDescription>Connexion au dashboard administrateur</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
            {error && <ErrorText>{error}</ErrorText>}
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? 'Connexion…' : 'Se connecter'}
            </Button>
          </form>
        </CardContent>
      </Card>
      </div>
    </StarrySky>
  )
}
