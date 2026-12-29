---
---
window.archivos = [
{% for archivo in site.static_files %}{{ archivo.path | remove_first: "/" | jsonify }},
{% endfor %}];
