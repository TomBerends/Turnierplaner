function submitForm(formElement, callback = () => {}) {
  const url = formElement.getAttribute('action');
  const method = formElement.getAttribute('method');
  const data = Object.fromEntries(new FormData(formElement).entries());
  const { ajaxResponseType, ajaxTarget } = formElement.dataset;
  const acceptHeader =
    ajaxResponseType === 'html' ? 'text/html' : 'application/json';
  const sendRequest = async (url, method, jsonData) => {
    const options = {
      method: method,
      headers: {
        'Content-Type': 'application/json',
        Accept: acceptHeader,
      },
      body: JSON.stringify(jsonData),
    };
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(errorMessage);
    }
    if (ajaxResponseType === 'html') {
      const parser = new DOMParser();
      const html = await response.text();
      const dom = parser.parseFromString(html, acceptHeader);
      const fragment = document.createDocumentFragment();
      fragment.append(dom.documentElement);
      fragment.querySelectorAll('script').forEach((unexecutableScript) => {
        const executableScript = document.createElement('script');
        executableScript.innerHTML = unexecutableScript.innerHTML;
        [...unexecutableScript.attributes].forEach((attr) => {
          executableScript.setAttribute(attr.nodeName, attr.nodeValue);
        });
        Object.assign(executableScript.dataset, unexecutableScript.dataset);
        unexecutableScript.replaceWith(executableScript);
      });
      if (ajaxTarget) {
        document
          .querySelector(ajaxTarget)
          .replaceWith(fragment.querySelector(ajaxTarget));
      }
      return fragment;
    } else {
      return response.json();
    }
  };
  sendRequest(url, method, data).then(callback);
}
