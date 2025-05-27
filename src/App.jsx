import Board from "./components/Board"

function App() {
  return (
    <>
      <div className="container pt-3.5 mx-auto">
        <h1 className="text-center text-yellow-500 text-5xl font-bold">Tic Tac Toe</h1>
        <div className="flex justify-center mt-4">
          <Board />
        </div>
      </div>
    </>
  )
}

export default App
