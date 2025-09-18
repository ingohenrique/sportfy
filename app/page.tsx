"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Users, Clock, Star, Plus, User, History, Home, Zap, Trophy, Target } from "lucide-react"
import Image from "next/image"

export default function SporftySportsApp() {
  const [currentScreen, setCurrentScreen] = useState<"home" | "profile" | "create-event" | "history">("home")

  const HomeScreen = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="gradient-primary text-white p-6 pb-12">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <Image src="/logo.png" alt="Sporfty" width={24} height={24} className="rounded-lg" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Sporfty</h1>
            <p className="text-white/90 text-sm">Conecte-se e jogue junto!</p>
          </div>
        </div>

        <div className="bg-white/10 rounded-2xl p-4 border border-white/20">
          <div className="flex items-center gap-3 mb-3">
            <Zap className="w-5 h-5 text-white" />
            <h2 className="text-lg font-bold">Encontre seu próximo jogo</h2>
          </div>
          <p className="text-white/90 text-sm mb-4">
            Descubra eventos esportivos próximos e conecte-se com pessoas do seu nível
          </p>
          <Button
            onClick={() => setCurrentScreen("create-event")}
            className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30 rounded-xl h-12 font-semibold"
            variant="outline"
          >
            <Plus className="w-4 h-4 mr-2" />
            Criar Evento
          </Button>
        </div>
      </div>

      <div className="px-4 -mt-8 relative z-10 pb-24">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-foreground">Eventos Próximos</h3>
          <Badge className="bg-primary/10 text-primary border-primary/20 rounded-xl px-3 py-1 text-sm font-semibold">
            12 disponíveis
          </Badge>
        </div>

        <div className="space-y-4">
          <Card className="ios-shadow-lg border-0 rounded-2xl bg-white">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-primary text-white rounded-xl px-3 py-1 text-sm font-semibold">Futebol</Badge>
                    <Badge variant="outline" className="rounded-xl px-3 py-1 text-sm border-primary/30 text-primary">
                      Intermediário
                    </Badge>
                  </div>
                  <h4 className="font-bold text-lg mb-3 text-foreground">Futebol na Vila Olímpia</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>Hoje, 18:00 - 20:00</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>Arena Vila Olímpia - São Paulo, SP</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary" />
                      <span>8/12 jogadores confirmados</span>
                    </div>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <p className="text-2xl font-bold text-primary">R$ 25</p>
                  <p className="text-xs text-muted-foreground">por pessoa</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 rounded-xl h-10 text-sm bg-transparent">
                  Mais Info
                </Button>
                <Button className="flex-1 bg-primary hover:bg-primary/90 rounded-xl h-10 text-sm font-semibold">
                  Quero Jogar
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="ios-shadow-lg border-0 rounded-2xl bg-white">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-blue-500 text-white rounded-xl px-3 py-1 text-sm font-semibold">Vôlei</Badge>
                    <Badge variant="outline" className="rounded-xl px-3 py-1 text-sm border-blue-300 text-blue-600">
                      Iniciante
                    </Badge>
                  </div>
                  <h4 className="font-bold text-lg mb-3 text-foreground">Vôlei de Praia - Copacabana</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-500" />
                      <span>Amanhã, 16:00 - 18:00</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-blue-500" />
                      <span>Praia de Copacabana - Rio de Janeiro, RJ</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-500" />
                      <span>4/8 jogadores confirmados</span>
                    </div>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <p className="text-2xl font-bold text-blue-500">Gratuito</p>
                  <p className="text-xs text-muted-foreground">ao ar livre</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 rounded-xl h-10 text-sm bg-transparent">
                  Mais Info
                </Button>
                <Button className="flex-1 bg-blue-500 hover:bg-blue-600 rounded-xl h-10 text-sm font-semibold text-white">
                  Quero Jogar
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="ios-shadow-lg border-0 rounded-2xl bg-white">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-orange-500 text-white rounded-xl px-3 py-1 text-sm font-semibold">
                      Basquete
                    </Badge>
                    <Badge variant="outline" className="rounded-xl px-3 py-1 text-sm border-orange-300 text-orange-600">
                      Avançado
                    </Badge>
                    <Badge className="bg-yellow-400 text-yellow-900 rounded-xl px-2 py-1 text-xs font-bold">
                      <Star className="w-3 h-3 mr-1" />
                      TOP
                    </Badge>
                  </div>
                  <h4 className="font-bold text-lg mb-3 text-foreground">Basquete 3x3 - Ibirapuera</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-orange-500" />
                      <span>Sábado, 14:00 - 16:00</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-orange-500" />
                      <span>Parque Ibirapuera - São Paulo, SP</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-orange-500" />
                      <span>5/6 jogadores confirmados</span>
                    </div>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <p className="text-2xl font-bold text-orange-500">R$ 15</p>
                  <p className="text-xs text-muted-foreground">por pessoa</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 rounded-xl h-10 text-sm bg-transparent">
                  Mais Info
                </Button>
                <Button className="flex-1 bg-orange-500 hover:bg-orange-600 rounded-xl h-10 text-sm font-semibold text-white">
                  Quero Jogar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )

  const ProfileScreen = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="gradient-primary text-white p-6 pb-12">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">João Silva</h1>
            <p className="text-white/90 text-sm">Membro desde março 2024</p>
            <div className="flex items-center gap-2 mt-1">
              <Trophy className="w-4 h-4 text-yellow-300" />
              <span className="text-xs text-yellow-300 font-semibold">Jogador Ativo</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-8 relative z-10 pb-24">
        <Card className="ios-shadow-lg border-0 rounded-2xl mb-6 bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Esportes Praticados
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                    <span className="text-white text-lg">⚽</span>
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Futebol</p>
                    <p className="text-muted-foreground text-sm">Nível: Intermediário</p>
                  </div>
                </div>
                <Badge className="bg-primary/10 text-primary border-primary/20 rounded-xl px-3 py-1 font-bold text-sm">
                  23 jogos
                </Badge>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                    <span className="text-white text-lg">🏐</span>
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Vôlei</p>
                    <p className="text-muted-foreground text-sm">Nível: Iniciante</p>
                  </div>
                </div>
                <Badge className="bg-blue-100 text-blue-600 border-blue-200 rounded-xl px-3 py-1 font-bold text-sm">
                  8 jogos
                </Badge>
              </div>
            </div>

            <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                    <span className="text-white text-lg">🏀</span>
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Basquete</p>
                    <p className="text-muted-foreground text-sm">Nível: Avançado</p>
                  </div>
                </div>
                <Badge className="bg-orange-100 text-orange-600 border-orange-200 rounded-xl px-3 py-1 font-bold text-sm">
                  15 jogos
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="ios-shadow-lg border-0 rounded-2xl bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              Partidas Recentes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-primary/5 rounded-xl p-3 border border-primary/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-foreground">Futebol na Vila Olímpia</p>
                  <p className="text-muted-foreground text-sm">15 Set 2024 • 18:00</p>
                </div>
                <Badge className="bg-primary/10 text-primary border-primary/20 rounded-xl px-3 py-1 font-semibold text-sm">
                  Participou
                </Badge>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-foreground">Vôlei de Praia - Ipanema</p>
                  <p className="text-muted-foreground text-sm">12 Set 2024 • 16:00</p>
                </div>
                <Badge className="bg-blue-100 text-blue-600 border-blue-200 rounded-xl px-3 py-1 font-semibold text-sm">
                  Participou
                </Badge>
              </div>
            </div>

            <div className="bg-orange-50 rounded-xl p-3 border border-orange-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-foreground">Basquete 3x3 - Ibirapuera</p>
                  <p className="text-muted-foreground text-sm">10 Set 2024 • 14:00</p>
                </div>
                <Badge className="bg-orange-100 text-orange-600 border-orange-200 rounded-xl px-3 py-1 font-semibold text-sm">
                  Participou
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const CreateEventScreen = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="gradient-primary text-white p-6 pb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Plus className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Criar Evento</h1>
            <p className="text-white/90 text-sm">Organize um jogo e convide outros jogadores</p>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-8 relative z-10 pb-24">
        <Card className="ios-shadow-lg border-0 rounded-2xl bg-white">
          <CardContent className="p-6 space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-4 text-foreground">Tipo de Esporte</h3>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="h-16 rounded-2xl flex-col gap-2 border-2 border-primary bg-primary/5 text-primary hover:bg-primary/10"
                >
                  <span className="text-2xl">⚽</span>
                  <span className="text-sm font-bold">Futebol</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 rounded-2xl flex-col gap-2 border-border hover:bg-muted/50 bg-transparent"
                >
                  <span className="text-2xl">🏐</span>
                  <span className="text-sm font-semibold">Vôlei</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 rounded-2xl flex-col gap-2 border-border hover:bg-muted/50 bg-transparent"
                >
                  <span className="text-2xl">🏀</span>
                  <span className="text-sm font-semibold">Basquete</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 rounded-2xl flex-col gap-2 border-border hover:bg-muted/50 bg-transparent"
                >
                  <span className="text-2xl">🎾</span>
                  <span className="text-sm font-semibold">Tênis</span>
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-base font-bold mb-3 text-foreground">Local do Evento</label>
                <div className="bg-muted rounded-xl p-4 border border-border">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">Arena Vila Olímpia - São Paulo, SP</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-base font-bold mb-3 text-foreground">Data</label>
                  <div className="bg-muted rounded-xl p-4 border border-border">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">18 Set 2024</span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-base font-bold mb-3 text-foreground">Horário</label>
                  <div className="bg-muted rounded-xl p-4 border border-border">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">18:00</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-base font-bold mb-3 text-foreground">Nível Sugerido</label>
                <div className="flex gap-2">
                  <Badge variant="outline" className="rounded-xl px-4 py-2 cursor-pointer hover:bg-primary/10 text-sm">
                    Iniciante
                  </Badge>
                  <Badge className="bg-primary text-white rounded-xl px-4 py-2 cursor-pointer text-sm font-bold">
                    Intermediário
                  </Badge>
                  <Badge variant="outline" className="rounded-xl px-4 py-2 cursor-pointer hover:bg-primary/10 text-sm">
                    Avançado
                  </Badge>
                </div>
              </div>

              <div>
                <label className="block text-base font-bold mb-3 text-foreground">Número Máximo de Jogadores</label>
                <div className="bg-muted rounded-xl p-4 border border-border">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">12 jogadores</span>
                  </div>
                </div>
              </div>
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 rounded-xl h-12 text-base font-bold ios-shadow">
              Criar Evento
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const HistoryScreen = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="gradient-primary text-white p-6 pb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <History className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Histórico</h1>
            <p className="text-white/90 text-sm">Suas partidas e eventos anteriores</p>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-8 relative z-10 pb-24">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card className="ios-shadow border-0 rounded-xl bg-white">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary mb-1">46</p>
              <p className="text-xs text-muted-foreground font-semibold">Jogos</p>
            </CardContent>
          </Card>
          <Card className="ios-shadow border-0 rounded-xl bg-white">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-blue-600 mb-1">3</p>
              <p className="text-xs text-muted-foreground font-semibold">Esportes</p>
            </CardContent>
          </Card>
          <Card className="ios-shadow border-0 rounded-xl bg-white">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-orange-600 mb-1">127</p>
              <p className="text-xs text-muted-foreground font-semibold">Amigos</p>
            </CardContent>
          </Card>
        </div>

        <Card className="ios-shadow-lg border-0 rounded-2xl bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-bold">Atividades Recentes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center ios-shadow">
                  <span className="text-white text-lg">⚽</span>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-foreground">Futebol na Vila Olímpia</p>
                  <p className="text-muted-foreground text-sm mb-1">15 Set 2024 • 18:00-20:00</p>
                  <p className="text-primary font-semibold text-sm">12 jogadores • R$ 25</p>
                </div>
                <Badge className="bg-primary/10 text-primary border-primary/20 rounded-xl px-3 py-1 font-bold text-sm">
                  Concluído
                </Badge>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center ios-shadow">
                  <span className="text-white text-lg">🏐</span>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-foreground">Vôlei de Praia - Ipanema</p>
                  <p className="text-muted-foreground text-sm mb-1">12 Set 2024 • 16:00-18:00</p>
                  <p className="text-blue-600 font-semibold text-sm">8 jogadores • Gratuito</p>
                </div>
                <Badge className="bg-blue-100 text-blue-600 border-blue-200 rounded-xl px-3 py-1 font-bold text-sm">
                  Concluído
                </Badge>
              </div>
            </div>

            <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center ios-shadow">
                  <span className="text-white text-lg">🏀</span>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-foreground">Basquete 3x3 - Ibirapuera</p>
                  <p className="text-muted-foreground text-sm mb-1">10 Set 2024 • 14:00-16:00</p>
                  <p className="text-orange-600 font-semibold text-sm">6 jogadores • R$ 15</p>
                </div>
                <Badge className="bg-orange-100 text-orange-600 border-orange-200 rounded-xl px-3 py-1 font-bold text-sm">
                  Concluído
                </Badge>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-400 rounded-xl flex items-center justify-center ios-shadow">
                  <span className="text-white text-lg">⚽</span>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-foreground">Futebol Society - Morumbi</p>
                  <p className="text-muted-foreground text-sm mb-1">08 Set 2024 • 19:00-21:00</p>
                  <p className="text-gray-500 font-semibold text-sm">10 jogadores • R$ 30</p>
                </div>
                <Badge
                  variant="outline"
                  className="rounded-xl px-3 py-1 font-bold border-gray-300 text-gray-600 text-sm"
                >
                  Cancelado
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <HomeScreen />
      case "profile":
        return <ProfileScreen />
      case "create-event":
        return <CreateEventScreen />
      case "history":
        return <HistoryScreen />
      default:
        return <HomeScreen />
    }
  }

  return (
    <div className="max-w-md mx-auto bg-background min-h-screen relative">
      {renderScreen()}

      <div className="navbar-fixed rounded-t-2xl mx-3 mb-3">
        <div className="flex justify-around p-3">
          <Button
            variant={currentScreen === "home" ? "default" : "ghost"}
            size="sm"
            onClick={() => setCurrentScreen("home")}
            className={`flex-1 mx-1 rounded-xl h-12 flex-col gap-1 transition-all duration-200 ${
              currentScreen === "home"
                ? "bg-primary text-white ios-shadow"
                : "hover:bg-primary/10 text-muted-foreground"
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-xs font-semibold">Início</span>
          </Button>
          <Button
            variant={currentScreen === "create-event" ? "default" : "ghost"}
            size="sm"
            onClick={() => setCurrentScreen("create-event")}
            className={`flex-1 mx-1 rounded-xl h-12 flex-col gap-1 transition-all duration-200 ${
              currentScreen === "create-event"
                ? "bg-primary text-white ios-shadow"
                : "hover:bg-primary/10 text-muted-foreground"
            }`}
          >
            <Plus className="w-5 h-5" />
            <span className="text-xs font-semibold">Criar</span>
          </Button>
          <Button
            variant={currentScreen === "history" ? "default" : "ghost"}
            size="sm"
            onClick={() => setCurrentScreen("history")}
            className={`flex-1 mx-1 rounded-xl h-12 flex-col gap-1 transition-all duration-200 ${
              currentScreen === "history"
                ? "bg-primary text-white ios-shadow"
                : "hover:bg-primary/10 text-muted-foreground"
            }`}
          >
            <History className="w-5 h-5" />
            <span className="text-xs font-semibold">Histórico</span>
          </Button>
          <Button
            variant={currentScreen === "profile" ? "default" : "ghost"}
            size="sm"
            onClick={() => setCurrentScreen("profile")}
            className={`flex-1 mx-1 rounded-xl h-12 flex-col gap-1 transition-all duration-200 ${
              currentScreen === "profile"
                ? "bg-primary text-white ios-shadow"
                : "hover:bg-primary/10 text-muted-foreground"
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-xs font-semibold">Perfil</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
