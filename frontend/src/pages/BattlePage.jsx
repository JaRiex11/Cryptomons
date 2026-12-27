function BattlePage({ isWalletConnected, walletAddress }) {
  return (
    <main className="profile-page">
      <section className="tab-content">
        {!isWalletConnected ? (
          <h1>Подключите кошелёк</h1>
        ) : (
          <h1>Страница боя</h1>
        )}
      </section>
    </main>
  )
}

export default BattlePage
