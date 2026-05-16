import React from 'react';

function useEscapeKey(escapeHandler) {

  React.useEffect(() => {
    const onEscape = (e) => {
      if (e.code === 'Escape') {
        escapeHandler();
      }
    }
    window.addEventListener('keydown', onEscape);

    return () => {
      window.removeEventListener('keydown',onEscape);
    }

  }, [escapeHandler])

  return null;
}

export default useEscapeKey;
