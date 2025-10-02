let count = 0;

function render() {
    const root = ReactDOM.createRoot(document.getElementById('root'));

    const minus = () => {
        count++;
        render();
    };

    const plus = () => {
        count--;
        render();
    };

    const element = React.createElement(
        'div',
        null,
        React.createElement('h2', null, `Count: ${count}`),
        React.createElement('button', { onClick: minus }, '+1'),
        React.createElement('button', { onClick: plus, style: { marginLeft: '10px' } }, '-1')
    );

    root.render(element);
}

render();