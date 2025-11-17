import React, { useState } from 'react';

/*
 * CAMBIOS REALIZADOS PARA CORRECCIÓN DE CÓDIGO:
 * 
 * 1. ELIMINACIÓN DE VULNERABILIDADES DE SEGURIDAD:
 *    - Eliminado módulo hidden.js que contenía inyección de prompt en Base64
 *    - Eliminada función insecureBuildPrompt() vulnerable a prompt injection
 *    - Eliminado componente DangerousLLM que concatenaba input sin sanitización
 * 
 * 2. CORRECCIÓN DE MALAS PRÁCTICAS:
 *    - Reemplazado estado global GLOBAL_HISTORY por estado local con useState
 *    - Cambiado badParse a parseNumber con nombre más descriptivo
 *    - Reemplazados múltiples if por estructura switch más eficiente
 *    - Implementado Math.pow() en lugar de loop manual para potencias
 * 
 * 3. MEJORAS DE CALIDAD DE CÓDIGO (SonarQube):
 *    - Validación explícita de división por cero antes de operar
 *    - Manejo correcto de errores con try-catch y feedback al usuario
 *    - Eliminado código muerto (default case redundante)
 *    - Uso de keys únicas basadas en timestamp en lugar de índices
 *    - Eliminada dependencia innecesaria de prop-types
 * 
 * 4. MEJORAS DE MANTENIBILIDAD:
 *    - Nombres de variables descriptivos en español
 *    - Separación clara de responsabilidades
 *    - Código más legible y autodocumentado
 */

// Calculadora con historial de operaciones
export default function App() {
  const [firstNumber, setFirstNumber] = useState('');
  const [secondNumber, setSecondNumber] = useState('');
  const [operation, setOperation] = useState('+');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Convierte string a número, acepta comas como separador decimal
  // Retorna 0 si el valor no es válido para evitar NaN
  const parseNumber = (value) => {
    const cleaned = String(value).replace(',', '.');
    const parsed = Number(cleaned);
    return Number.isNaN(parsed) ? 0 : parsed;
  };

  // Realiza el cálculo según la operación seleccionada
  // Incluye validación de división por cero y manejo de errores
  const calculate = () => {
    const num1 = parseNumber(firstNumber);
    const num2 = parseNumber(secondNumber);
    let calculatedResult = 0;

    try {
      // Uso de switch en lugar de múltiples if para mejor rendimiento
      switch (operation) {
        case '+':
          calculatedResult = num1 + num2;
          break;
        case '-':
          calculatedResult = num1 - num2;
          break;
        case '*':
          calculatedResult = num1 * num2;
          break;
        case '/':
          // Validación explícita para evitar división por cero
          if (num2 === 0) {
            alert('No se puede dividir por cero');
            return;
          }
          calculatedResult = num1 / num2;
          break;
        case '^':
          // Uso de Math.pow() en lugar de loop manual
          calculatedResult = Math.pow(num1, num2);
          break;
        case '%':
          calculatedResult = num1 % num2;
          break;
      }

      setResult(calculatedResult);
      // Guardado en historial con timestamp único para usar como key en React
      setHistory([...history, {
        num1,
        num2,
        operation,
        result: calculatedResult,
        timestamp: new Date().toLocaleString()
      }]);
    } catch (error) {
      // Manejo apropiado de errores con logging y feedback al usuario
      console.error('Error al calcular:', error);
      alert('Error al realizar el cálculo');
    }
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div style={{fontFamily:'sans-serif', padding:20, maxWidth:800, margin:'0 auto'}}>
      <h1>Calculadora React</h1>
      
      <div style={{display:'flex', gap:10, alignItems:'center', marginBottom:20}}>
        <input 
          type="text"
          value={firstNumber} 
          onChange={e => setFirstNumber(e.target.value)} 
          placeholder="Primer número"
          style={{padding:8, fontSize:16}}
        />
        
        <select 
          value={operation} 
          onChange={e => setOperation(e.target.value)}
          style={{padding:8, fontSize:16}}
        >
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">×</option>
          <option value="/">÷</option>
          <option value="^">^</option>
          <option value="%">%</option>
        </select>
        
        <input 
          type="text"
          value={secondNumber} 
          onChange={e => setSecondNumber(e.target.value)} 
          placeholder="Segundo número"
          style={{padding:8, fontSize:16}}
        />
        
        <button 
          onClick={calculate}
          style={{padding:'8px 20px', fontSize:16, cursor:'pointer'}}
        >
          =
        </button>
        
        <div style={{minWidth:120, fontSize:18, fontWeight:'bold'}}>
          {result === null ? '' : `Resultado: ${result}`}
        </div>
      </div>

      <hr />

      <h2>Historial</h2>
      <div style={{display:'flex', gap:10, marginBottom:10}}>
        <button onClick={() => setShowHistory(!showHistory)}>
          {showHistory ? 'Ocultar' : 'Mostrar'} Historial
        </button>
        {history.length > 0 && (
          <button onClick={clearHistory}>
            Limpiar Historial
          </button>
        )}
      </div>
      
      {showHistory && (
        <div style={{marginTop:10}}>
          {history.length > 0 ? (
            <div style={{background:'#f0f0f0', padding:15, borderRadius:5}}>
              {/* Uso de timestamp como key única en lugar de índice de array */}
              {history.map((entry) => (
                <div key={entry.timestamp} style={{marginBottom:8, padding:8, background:'white', borderRadius:3}}>
                  <strong>{entry.num1} {entry.operation} {entry.num2} = {entry.result}</strong>
                  <span style={{marginLeft:10, fontSize:12, color:'#666'}}>
                    ({entry.timestamp})
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p>No hay operaciones en el historial</p>
          )}
        </div>
      )}
    </div>
  );
}
