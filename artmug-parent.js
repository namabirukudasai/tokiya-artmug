/* TOKIYA 아트머그 페이지 전체 테마 (단일 레이어).
   자간/행간/크기는 :root 토큰만 쓴다: 표시·버튼·라벨=카페24 써라운드
   (ls-display/lh-single, 제목은 lh-title), 작은 본문=프리텐다드(ls-body/lh-body).
   본문(#tokiya-page) 내부와 푸터는 건드리지 않는다. */
(function(){
  'use strict';
  var CSS=[
    "@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css');",
    "@font-face{font-family:'Cafe24 Ssurround';src:url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2105_2@1.0/Cafe24Ssurround.woff') format('woff');font-weight:normal;font-display:swap}",
    ":root{--tk-grad:linear-gradient(90deg,#ff7a59,#ff2e93);--tk-dark:linear-gradient(150deg,#171321,#2a1420);--tk-ink:#171321;--tk-pink:#ff2e93;--tk-line:#e6dfe8;--tk-sub:#8a7f92;--tk-body:#5b5266;--tk-shadow:none;--tk-shadow-dark:none;--tk-border:2px solid var(--tk-line);--tk-radius:18px;--tk-radius-sm:12px;--tk-pill:999px;--tk-font-display:'Cafe24 Ssurround','Pretendard Variable',Pretendard,-apple-system,'Apple SD Gothic Neo','Noto Sans KR',sans-serif;--tk-font-body:'Pretendard Variable',Pretendard,-apple-system,'Apple SD Gothic Neo','Noto Sans KR',sans-serif;--tk-fs-title:28px;--tk-fs-head:19px;--tk-fs-body:14px;--tk-fs-small:13px;--tk-fs-xs:11px;--tk-fs-price:28px;--tk-fs-top:15px;--tk-ls-display:.01em;--tk-ls-body:0;--tk-lh-title:1.2;--tk-lh-single:1.2;--tk-lh-body:1.4;--tk-lh-loose:1.5;--tk-lh-price:1.2}",
    /* 0. 기본·상단 바 */
    "html{background:#fdfbff !important}",
    "body{margin:0 !important;background:#fdfbff !important;color:#171321 !important;font-family:var(--tk-font-body) !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#wrapBody{width:100% !important;background:transparent !important;font-family:var(--tk-font-body) !important;letter-spacing:var(--tk-ls-body) !important}",
    ".siteWidth{margin-left:auto !important;margin-right:auto !important;box-sizing:border-box !important}",
    ".subContent{margin-left:auto !important;margin-right:auto !important;box-sizing:border-box !important;font-family:var(--tk-font-body) !important;color:#171321 !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#topUtil{width:100% !important;min-height:64px !important;box-sizing:border-box !important;background:var(--tk-dark) !important;border-bottom:none !important;box-shadow:none !important;color:#fff !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;line-height:var(--tk-lh-single) !important;font-size:var(--tk-fs-top) !important;overflow:visible !important}",
    "#topUtil .siteWidth{overflow:visible !important;background:transparent !important;min-height:64px !important}",
    "#topUtil .right{background:transparent !important;height:auto !important;overflow:visible !important;margin:0 !important;padding:0 !important}",
    "#topUtil .right>a{background:transparent !important;display:block !important;text-decoration:none !important}",
    "#topUtil .right>a:hover{background:transparent !important}",
    "#topUtil .menuTop{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;height:38px !important;min-height:38px !important;margin:13px 0 0 !important;padding:0 14px !important;overflow:visible !important;vertical-align:top !important;background:transparent !important;line-height:var(--tk-lh-single) !important}",
    "#topUtil .menuTop,#topUtil a{color:#fff !important;font-size:var(--tk-fs-top) !important;font-weight:700 !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important;line-height:var(--tk-lh-single) !important}",
    "#topUtil .menuTop:hover,#topUtil a:hover{background:transparent !important;color:#ff8fab !important}",
    "#logo{background:transparent !important;float:left !important;margin:0 !important;padding:0 !important;height:auto !important;overflow:visible !important}",
    "#logo a,#logo a:hover{display:inline-flex !important;align-items:center !important;justify-content:center !important;background:transparent !important;background-color:transparent !important;border:none !important;border-radius:0 !important;padding:0 !important;margin:13px 0 0 !important;box-shadow:none !important;outline:none !important;text-decoration:none !important;overflow:visible !important}",
    "#logo img{display:block !important;content:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAb8AAAG/CAYAAADIE9lyAAAACXBIWXMAAAsSAAALEgHS3X78AAAAG3RFWHRTb2Z0d2FyZQBDZWxzeXMgU3R1ZGlvIFRvb2zBp+F8AAAgAElEQVR4nO2debgkVX2/32pGFnEBsUUUFaOSKBdcolGJ+BjxKsp1xS0SeLguCW6Dj4lRJ2riLnHio3FBRYVH47gBbsERXGJ0foiigijRoEEUFUZFiOzMcn9/fPuke+50VZ2qPqf6VNXnfZ557ix3uup2V523zjnfJVtZWUEIIYToE5nkJ4QQom9IfkIIIXqH5CeEEKJ3SH5CCCF6h+QnhBCid0h+QggheofkJ4QQondIfkIIIXqH5CeEEKJ3SH5CCCF6h+QnhBCid0h+QggheofkJ4QQondIfkIIIXqH5CeEEKJ3SH5CCCF6h+QnhBCid0h+QggheofkJ4QQondIfkIIIXqH5CeEEKJ3SH5CCCF6h+QnhBCid0h+QggheofkJ4QQondIfkIIIXqH5CeEEKJ3SH5CCCF6h+QnhBCid0h+QggheofkJ4QQondIfkIIIXqH5CeEEKJ3SH5CCCF6h+QnhBCid0h+QggheofkJ4QQondIfkIIIXqH5CeEEKJ3SH5CCCF6h+QnhBCid0h+QggheofkJ4QQondIfkIIIXqH5CeEEKJ3SH5CCCF6h+QnhBCid0h+QggheofkJ4QQondIfkIIIXqH5CeEEKJ3SH5CCCF6h+QnhBCid0h+QggheofkJ4QQondIfkIIIXqH5CeEEKJ3SH5CCCF6h+QnhBCid0h+QggheofkJ4QQondIfkIIIXqH5CeEEKJ3SH5CCCF6h+QnhBCid0h+QggheofkJ4QQondIfkIIIXqH5CeEEKJ3SH5CCCF6R1fllwFHAofM+0SEEJ3jcuDfgd/O+0REfboovyHwXuCBwB7AYL6nI4ToGDcClwJvwSQoWkjX5JcBXwAOBdYAnfrhhBBJkGFjy2bgicAP53s6og5dk99a4PXALkh8Qoi4DIDzgYfN+0REdbomv68CDwa2z/tEhBCdJwOuAw5Hs7/W0TX5/QD4IyQ/IUQzrADPQnt/rUPyE0KI+kh+LUXyE0KI+kh+LUXyE0KI+kh+LaWP8stGv4QQoogVyqPGJb+W0kf5bcXyc4QQIo8M2BO4bcn3SX4tpW/yy4BfYXk5+zZ1UkKI1rEZeAfw+JLvk/xaSl/l98eNnZEQoq2cDDyz5Hskv5Yi+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHQkvw4j+QkhxHR85XcU8KX4pyNCIvkJIcR0fOX3fuCi0Z9/C9wEXA5sHv1ZJIjkJ4QQ0/GRH8ANwM2j328DbgS2An8ArgauB34G/AK4BDgTk6aYI5KfEEJMx1d+Wc7fu8F1O7Bl9PUG4FpsVvjfmAi/hWaIjSP5CSHEdHzl58NqQa5gs8NtwHXAZcAXgM8BPwx0TFGA5CeEENMJKb9pTJsxbgEuBc4FzkCBNNGQ/IQQYjqx5TeNjLEUbwZ+CWwC3o0F1XRqwJ4nkp8QQkxnHvKbxIlwGxY0cz7wSSynUHuEMyL5CSHEdOYtv0mcCG8AfgJ8Hu0PzoTkJ4QQ00lJfg4nwZuBXwNfR3uDtZD8hBBiOr7yc+PNLkyP6pz8GopJCf4G+Cq2L6iZoCeSnxBCTMe3wsuXMAHtDtwG2Hv06zbAnsBuwK6r/k+ogXf1TPCjo/PWnmAJkp8QQkynamFrN+u7/ejrvsB+wP7AQaNf+4/+fk9ggI1VIWTojn0jljP4alRsuxDJTwghphOjq0OGSfBBwOOB+wJDbMnUvd4sg/KkBM8Gjp7x9TqL5JcuGeMnyBRpYlkl9ffAl9+Nvoa+2RaAJwR+zTZwHs0EeDTV0mgBeCHwMGymuBtjidW9Ztxy6BXAG4BTZji/TiL5pctG4D5YCaTUWAP8E/FvqNOB+0U+RhNsAa7Cihv/EBu8L2D2B4h1wCuAW8z4Om3ja8DjiD+jmUc/v0VgmfGMcDd2nBVWZYDtB24ETkB7gf+H5JcmQ+xnufW8TySHAXYzPSXycc4HDox8jCYZYCJ0Vf5nzdVaB7wMk1+nbuQCBsAXgafSTfk5hsBfAo/F7oHbYUEzdZZF3SzwYuDvUVoEIPmlyhLwEdId1AbYpvqfRD7OJmzml+J7MAtuMNqKLUt9HjiR6k/lkl9cUujkngGPwh40Hw7cifoSHGBL8O8D3lzj/3cKyS9N1gPPJ//nmDcZNoM5kLjLKF2Vn2MyTP18YC3VZoGSX1xSkN8kC8BxwOHAAdSTYIatPJyJzQJ7uwwq+aXJJuD+pCs/sEHoGcS96bsuP4cLbvg59p76ClDyi0tq8nO4QKejsdSJNVQbK9zD67nY9dPLxHjJLz0yrKXJ7UlbfmuAT2M3fiz6Ij/HAKvifxR+A5LkF5dU5edwM8GnYeNFlVmgK5h9CXAMPRSg5JceC8D/wyK8Uv5wBtiNc3DEY/RNfmDX6E+AB1D+c0t+cUldfo4F4HXAY0Z/9n1odisOP8OCa3olQMkvPdZiwQ8ppjhMkmEdqPeNeIy+ym8b8GVsBliE5BeXtsjPsQy8Crgj1WaBAyzw6on0SICSX3qcgT3BpbzkCeNB+iXEy/fro/zABqNrgDcB/1rwfZJfXNomP7AUifdhkaG7U02A12CRpb0QoOSXHmU/Q2p8HHhepNfuq/zArtVvYwEweRF5kl9c2ig/xzrgOcAdsGvJ571yKUxPpQcClPzSYghcBNySdgxmGfaePzTS6/ddftdSPPuT/OJSRX5nrvq7FFgCXo+Nib4xBAMs4K5K1HErkfzSYi3wWtozmGXAlVjOUYzz7bP8wN7fs4DjmT77k/zi4iu/C4HNoz//gXFnhWuxoLBLmZ9IFoC3Ag/B7zpxs8TvY9ddZwUo+aXF6cCj530SFXAJsy8nzr5f3+XnAhGOZ3pJKskvLnU6uW8f/do2+noD8HtMgj/D6pKeSbOf1xD4Z6xKjM8M0O3nnwMcS0cT4SW/tDgfuBftGchcsuzHsYo0oem7/Nz7+49MX/qU/OJSR36wczd3sHO9CZsV/hZLMG+y83qGzQD/GnsPfQS4BfgM8GyP728dkl86DLEbYl/ad6FtwgrwxnjdPssPxkuf0wZ7yS8udeWXx6QUt2CpQj/AJNhUwMxJWGUYXwFej7VEKoo6biWSXzqsxXJ02hLsMskvgEcQfnlE8rNB6mJsOXz1+yv5xSW0/CZZLcKLgLfQjASrCHCAteNapmPdICS/dDgFeBLtG8gy4GpsXyr0jSv5jSvxH8nOS2SSX1xiym+SyQLn/wG8hvjLoeuxVAifa2cNtmf5CDq0/yf5pcNXgQfN+yRqkGH7GKcCfxf4tSW/ccrDMez85C35xaUp+TmcBJtoO5QBH8L/gXsAfJa4tXwbRfJLgwXgE8DdaOcgth2/clxVkfyKg14kv7g0LT+H675+LvA24i03DrFx508pjwJtoqJTo0h+abCMJaPuRTsHMZfs/gTCLotIfsYK8H52nllLfnHxld9g4vcrOb+vipsFXootUcYSzgLWOPueHt/rKsAcRgeWPyW/NFiPtSapUosvJVw+2gmE3feT/IwMG6BWp5NIfnHxld9vRl/XALuNvt5i9NVRt1yhCzh5D1btJwZLWMTpPvhFgJ5F+FWexpH80uB0rKDsoOwbE8WnFFcdmpKf7+vvMvradN3VAfBhJD9IT34rWJT2jzDxgY1BdwXuDtxp9Gtv7HNySfBVGGDJ8p8iTj4t+F9LsQtbNIbkN3/cskPM5PbtxBVrrGT3JuSXAWdjlTeKuBW2N3I/qreMmZUB8ElseXwSyS8usxa2zrAms/fDgtkOw/pf7j369yoSdPuApxGvkPwZWL5uWTs113NyWvpNa5D85s8S8A5sQA09o3CRmOeNXj+mYAfA14HHBTxGE/IbAG/Eb0nJDWavw7pn70Ezs0DJb0yb5Lcad/08D0szGGKrCVWaz24hrgB/jp1j0TnFruzUCJLf/ImZ3D5ZoeHeWGLrtNJLIYhRDb4p+Z1E9TSNdcBLaWafVvIb02b5rWYZu4YOwL/tUGzxLAEfpTz6s6zubPJIfvMlwzayn0WcZckMqzZ/PNYg1zepte6xrgZeTbi9gJTllwFfoZncTO35jemS/BzrR8e5LX4SdHuApxI+txZgAxa57ZP6cAY7P5S1Aslvvrg8mwcTZ/nMrc0/AIsmjZlO4Z5I30q4qLSU5QfNlaQrSnV4OTtGFdZ57aYGARe+Pytdkx/Y3v97gYOAXSkfD1zn9dBBZu5cTgPuUnIesaK8G0Hymy8LWKTn/sTbO/oS1sqkiUT60E/lqctvERuwYhcj3w6cyM4PFUvYstkeM7z27sCdiS9wFxH8swCv9XniVj9xNN3JfYjtJz8ZC7DymQFeBryY8EuPvqsKK9gY1rrOD5LffFnCBs8YszE3E/sg44F9I/CwwMeZxBVhPoYw+36py2+IRYnGfKBwn+NLmb6cPMtMagW7Bv+FuA9gYO/z+dgS/EUzvlZTg1bT8nOsBV6APZSU4d7Xwwj7vixgP//BJa/ras8+l5bt/Ul+88UtW8Xa77sWeCXjQfMk7GaOve8XqgJ86vLLgO/hVx2jLkW1PUOwCLyLZuR3IeGrAMVkXvIDu4degQmwbO9tO7aqEzoCdB1WzqxsVcAVYXhByfclheQ3PzJsXf0I4u33bcYGZvchL2PLRT5LKnWPGbL+Xxvkdw72lBwLt6/yROJU+pf88pmn/MBm5euxz6ZMPluApxP2AcnFJPxZyfGLOo8ki+Q3P1xy+4HEk98F7LjMOcSEUvY0OQsuLD/EHkDq8htiCfIxZ36xpSH55TNv+cF4X7ksD3iAtR06OPDx12IzwLIH5lnuo7kg+c2PBawTQqxZGFgu0OqlkNitk0IOcqnLzwUsxXyYWMGe5mNFN0p++aQgP7DP6GP4FVWYds/PQgZ8g/L70M3+7hbw2FGR/ObHMlbZJUbSuVt+PJqdb8oqTSzr4ArxHsHsSyCpyy9mwBIUtzMKheSXTyryA5uBvZHiPMBY+8O+KT0ZNkuMda0GRfKbHycBxxJvyfNabAlk9UCziFVwiBXa7gbsY5h9QEhdfrEDiJqooiH55ZOS/MD20Z82cdw8zgMeGfC4voFdLtr7/gGPHQ3Jbz64iynWfl/RRZgBPyVublpeC56qpCy/JvImXfuY44knDMkvn9Tk57MEOVnSMOQMzCfvz9USfgQtCHyR/ObDEDvXWPt9a4BPYzflNDYSPi9oEjfQPXTG10lVfgtYJZtDKa+BWJdYg9hqJL98UpMf2Of1AcqLT/+QsO/1EOssX/bQPMDKo8UqvB0MyW8++BaPrcsaLOcmL91gPTabiCm/3wEPZLabL7WuDgvYgPI0rBhxzJqaTclC8ssnRflB+b59rP6aG7CUm7Ko08uwQvpJy0Xymw8nA39J3D23A8kfZJawZcmYye4h8o6akt+3sMjb203599uO/n5f7Ol3H6wkGBHPy8363k687t0OyS+fVOXnU30lA76NdVkJ9X4vYMuuPkufx5F4vU/Jbz58EziEePt9VwD3KPieIfAdypdOZj2PWfN+murkvhWLjt1l9BXGXdvBfhb3q6lC0OcBhzdwLMkvn1TlB+XVV6ZVeApB2Rjr+Dz52y5JIPnNhyuIt9/nav2V1fCMKWB3Hl/HOkPXpSn5QXHKSZM3SdO1EiW/fFKWn2upVVR9xRWaDxkwtQ5rW1bU7d2Ns39ScG5zR/JrnkWsrFms/T7fGdd6LBozpvzKZqBlNCm/FBgA12H1XkM+rRch+eWTsvygvFyha3sUOu9vM7BnzjFhvGzf5HVcGcmveWJKp0qO3SJWhiz2vt9h1A977pP8XIPStxF/n28SyS+f1OUH5RWb8hohz8ImLI2qaJzdBpxJwkufkl/znIEtBRYtG9TFVVe5P+UDTIZFZe1N3NnfK6kfcdYH+bnl1mux96lJ8YHkV0Qb5LeM9XrM2/tz0ZeHEe59X4vNOIuul8lG2knev5Jf8/huGNehan5d2RNciPP5LPWf/rosP9fV/GbgUkx881gikvzyaYP8XMGMe5Ef+LId67Ye6vryqUucAVcCLyTRqE/Jr1maKGb9JeA1wH4l33c5tnn9hIjnMmu5o67JzwkPbG/vV1jQwqnMryKG5JdPG+QH5dVXXDpPqJJnQ6yIRtnS543YtZ1kpwfJr1nWAq8nXrALwP9ig8stS75vKybhabltoSiqMepDF+Q3KbwbsIeOi4H/xPZr5l0GSvLLpy3yK0tdyrCHrQXCvfe+hTLOBo4KdMygSH7N4nMzzUrVLhExLwAX9PJS6i25tF1+bunnO8B3scH/UixaLhUBSH75tEV+YCULH07+Zzjr/vtqlrESf7tTvPT5EywAb94PeTsh+TXLNymuytBV6vYYa7v8YndhD4Hkl0+b5FfWIs03/9eXBSxl6y4Uj7fJ7vtJfs2xgIX+7kN7B/O6/JB6Ra7bLj+wQecs4CnzPpEcJL982iQ/KC6ekQFXY59zCIZYV5MHU77v13T6jheSX3OUhSR3Fff0dyTVZz9dkJ+LtnsVaTb5lPzyaZv8ypY+weIOQkR9ZsB7KO9nuR1L73p2wffMBcmvOWI3Pk2VWao9dEF+MC5ZdgDp/SySXz5tk98y8E6Ky53Nkno07XhlD/QZcAEWHJPU0r/k1xxllRi6igt6+TjVq0w0Jb+sgWOk2udM8sunbfIbYoLJKz3mAlBCdVpfwvYZ70hxoM2lWHcJyS8iqcpviA3kdya9J/+m2ET1ItdNyG8rJufYy9FuBnw0zRSs9kXyy6dt8gMLajmQ/JSHulsQ01jAWqPlJdjDeNUjuaAXya8ZygrQdp0M+DnVn/5iy88FAbwHSxRuYoZ5AVZqKpXrQPLLp43yOwXro5knvy3APxJm/3kIvBd4dMH3uKCX1wU6ZjAkv2Yo67zcdZxkXk21fb8m5HcttmzzY4rDtkMdbwvwQdKpeiH55dNG+S1hy+vTUh5cwelPEm753SeWYTv2Xr6s4HsaR/JrhtOBR2EDQB+pG/LchPyuw7q0rwXeQPUiAXWOuZl0cv8kv3zaKD+fEorfJ9zqwzqsiEVRsrvrK/jUQMcMguQXnyHwOfqZ3D6JC3lervB/mpLfArYvcSHxio5PHnMbNkClUPZJ8sunjfIbAl/DIovzlj5/hSW7h/gclrGSjXtRLL9vYdseyXz2kl98XETUvvRbfnVKHTUhvxuBe2M3ZRO1V2HctPYNzH8fRPLLp43yy4AvkJ/v57YglgkTeOWun6JgviQjPiW/+KwDXkL/kttX40p9nYD/QNGU/B6B3ZRDrBBvXrRcSJwMnsd8BwTJL5+2yu89wLHky+96wj14+axsuXv/eBKKdJb84nMSdnP0db/PUeema1p+YLO/1xI/OGky//EFkY9VhOSXTxvlB8UrGKFbDWVYW66iHGZ37z+bhN4nyS8urv7dn9HvWR+M97o24D/YNyG/Ldjmv5PfAjboHUIzs7/fAc9lfk/Ekl8+bZVfUccFd81vJFyll1Ow2rV5D/izdneJguQXl6YGlraQAd/Gf+O7Kfk9nR3l4xPBFvIcvgE8roFjTUPyy6et8lvEJFMUhFKn6EQePukOKyRW31byi0vfk9tXU3Xje17y86lcEfocQiUeV0Xyy6et8itrN+Q+i0MJc32vB46jPN3hJNLJb5X8ItP35PbVuEiz4/EbLJqQ3zYs/2j1smOTgUouIOCeDRxrNZJfPm2W30fID9waABdjlVlCfBZrsVld0b0ywJLrk+nuIPnFw5X+eQyJfNgJ4GRzIn7J7k3J72h2Hrxc5GcTsz8IX3HfF8kvn7bKbwh8GitgnSe/kNGXS9hYV5br93Xmt7y/E5JfPMqevkIza2WSpi6ENVgekk+1h3nKD5rf+8ubhcZE8sunzfL7MPm5fqGLTS8CH6C4UbdLdD+84HsaRfKLh8+mcyi2M/vANaCZdIwq+37zlp+b/d0z0vFXMwAuwXKmmkLyy6er8qtba7foeGVda0LvM86M5BePdVgh15j7fS5/5rvAL2d4na3AbbGbJbasXTHpYyif4TTR0mgFS7zPGwSa+Bwd8yh8Lfnl01b5ZVjAS96Wi7sH30SYIKsMe5A9gOK+fhcDD8g5p8aR/OKQAR8iv7VIKAaY9I5i9iohPsmqIXCzrVdTfuOlIL8M+B7NLl9fSXO5f5JfPm2W34ewcSGvu0NI+UFxH0Gwz/8yrJRgEtKR/OJQtuEckh8SbkDZgDW6jL386Rv5lYL8wFJW3oGdd1N7f+fQTHCA5JdPl+V3PfB2qnVZKeKb+JU4ewiJfP6SXxwWsMi9OxacSwi2E7Y7gE++Tgh8l0CakN8AeBHlex9lT7YhifFknofkl0/b5ZdXdSWG/DYB9y34d8kvMqnIbxGb2cTe7wu9P9RUUr4b3A+m+EZoSn6vpFwyS1gdzqZumDpdMOog+eXTdvk1OfP7KsVbJi7C9IEk8vlLfnFYDzy/4DxCELo6O9iM9XSKo7ZC4TNopCQ/aH72V7UWah0kv3wkP382Yj0Ci87pamwrKInPX/KLwybi7/fFCowoW7sPxQAb2J9X8D0pLXuCzf420MzeH6PjXEW43mvTkPzykfz8kfzmTCry+x/i7/cB/AJrxxPyYmoy6OVi7GbII7WZnytC3UQgk2OAzTifTJxBQ/LLp63yc9WljqC4p5/k1yFSkN8CFqnXxOwgZGV2R1NVTTKsm/m+Bd/TlPzeiP8gUNQuJgZub/ethBuoJpH88mmz/MqS3EMHVEl+cyYF+a3FgkZizwy2Y0E1RcuGdVjCShU1EfRSVs4rRfm5Ho0PptnZ3xXAEwkf/CL55dNm+RVdo/OQnwJeIpOC/DaS/8QVipizgQz4ETYYNrHvV9TmJEX5gV8V+9AMgC8SLq3FIfnl02b5fY78hsyhy5uBn/yU6hCRFOT3S2BvmlkyfCRxwuBdwE7si2MXrDRb3k3zTewGjnkeuwDvplq6yOTg0mTqw1aszVLIbthLWAL/HYn/Pv+Y+KkbIWmr/Bawmd8BNFPYGiS/uTNv+Q2B7wC7RXr9SS6nOFhkFtYDfxXptSdZg5U8ykt230i8n9GRYYN/1Rn0WqwyzJ7BzyifNZhAigaZqiwC/wzcifgPbN8DjiWRwc+DtspvEQt4yQu6C93SCPzkdxlwGIl8/pJfWDLgUZFee5LdsM4IsZ6gh9hyY2zKfo4F7On1psjncQHVb8gMOAjYL/zp5LIb9l6ETHto6poFe2Bry6wP2iu/sn37Kp1VfPFJcr+EZldLCpH8hBBiOm2VX1lEcuhO7uBX21NdHSIi+QkhQtFW+a0DXkF+g+sMGytD9tY7H7hXweu5fNXDAh5zJiQ/IYSYThvl59NOLXRBfN9+fl+nmU4lXkh+QggxnTbKzyfHbwvW7DZUjrCrCVyULuNSdZ6K5BcFyU8IEYq2yu8bwF3Il9+NwKmE6waziAXY7EPxsueHsYL/SSD5CSHEdNoovwXgK1gKzrTBPUY3mCUstWKvnGO6476JOCX6aiH5CSHEdNoov2XgnRRL6Gosxy/UOftUPNqOVZSJ3ZzZG8lPCCGm00b5bcBqwBaNgZsJWyd2PXAc+akVbp/xpYStTjQTkp8QQkynbfJzdXnz9vscPyVsvt1J2Pt0i5zXdIW0n0sa7xMg+QkhRB5tk98Qk19Zu60vAU8JeNzTsSpBeT1AY3YlqY3kJ4QIwbSE6ttP/P53Of8v5QGobfJbiwWUFO33bQE+SLhIT1fk3ae6S8iKMjMj+QkhqjLEmhDvB9wbuCsW5n5H4NaMi32vmfJ/rwVuwIIu/he4EvgFNmO5HNuPgjQGybbJz3VjKRr/rgeeTbjzdR0k7kax/L6F1RJN4XMFJD8hhB+uyPghWImqu2OFk/fE2hXtUvN1t41+3YS16foD8DOsCPLXRn9fp/B4CNomP9dOrSzYJWRboSWsJVhRjl8GfAqTbjLCkfyEEHlkwJGjXw/BZny3ZjyjW1n1dZbjTH5dwYToZoi/Bv4b+DZwHnBRgGP60Cb5LWOtufLqeTL6twsI2xKrLM1hcqn1ZTnfMxckv9lYwgaG3QO9XlWuBE4k3FPcAhayvE+g16vD6ZQPJBnwYuL3+rsROINqLYQWsCahsa+JG4EziTfoLmP1Ie+DJS+vIZzsfMkYD+ZbMRleifU0/C621xQzgKJN8jsDeAzFUZ4DLBUiVFkzsDSH51Ac6Rk6qT4Ikl99XAHZJ5Ef5RSbG7ALKlTVhHXYk9wegV6vDl+mvP7fEDgb+6xjsh1rDVPl/V0G3kb8a2I71kMtdK3ERSwf6/7YkuZg9PopDBROhtuxa/8a4PtYA+kYImyL/IbAueQ3rwV737YBRxPuXDOsRmhZpGforvFBkPzq4+T3tIm/W6F42SE027BSRiHClicv5Mn9m6Z/prPwl9+9Ah0z72fchs2sq8rvHcSX3zb8HhR8yYD3YFX33UyvaBYxb5wIt2L7gtdgQRVvIpwE2yK/ddiSYt7sC+x6vAorPh2KBew98on0PIaE0hxA8psFJ7+jaFYOk4TsyLwIvJ3itiRNcDb+8rtn5HPZTj35vZ1mZn6h5DfEig4/hOIBNFWcCK/BPgG1BLQAACAASURBVKtQy2ttkd8m4L4l3+P66YXc71vEanqWzTi/TWKRniD5zUIK8gu5nr4OeAnF9fmaQPLzI5T8FrFl2j8ineXNOrgqIn2T3xI2DpXdtwPgRYQtL+Yb7PJxEurm4JD86pOC/CBMY0q35PkY5j/4pSa/k6mWENwm+S1hS7RFT+5toa/yK6uuAuP35o4Bj+uWyY+muGP8jcDrSCzYBSS/WUhFfiHW1BeBd1HcjLIpJD8/ZpXfIlb9v6wOZFvoo/x8lh1h3EX9sQGPPQQ+TXlS/WbgBBILdgHJbxZSkZ+76V9J/SUNnw3zppD8/JhFfq4qxwF0Q3zQT/mdggW77UJxgnnoKE/w3+/7AfAEEtvvA8lvFlKRH9iF/1Hqrau7YIeHk8ZAKPn5MYv8NpLO5x2KvsnPyWdfyvf6YtTVXAu8luIH5hBbMtGQ/OqTkvxmWfpcwJKlb08ag6Hk50dd+a0DXsE4f68r9El+buwpm/W5730v4QpZu9c8DTiC4rH2RiyYKpnu7ZNIfvVJSX6z9Mtai0WLzvtncEh+ftSRn08ydFvpk/x86mnCOMH8uVSrUlSGb1L9ZqxjfMhjB0Pyq09K8gO70D9MtaXPDPgGxZvWTSP5+VFHfqdjy19dpC/yG2IzOZ/I7AHwRcJXAVrCyqQVrR64/b6HBjxuUCS/+qQov6pr+77NL5tE8vOjqvwWgY9gnRhS+axD0hf5ueurbLkzZlmxM7DI0a05/550fp9D8qtPavJzCe9H47/McBJwLOnM+qA78isbnGalqvw2Era6R2r0QX5Vlq1XsHEg9KwPrCt70UPULNswjSH51Sc1+UH1qM+y92seSH5+VJGf7x5Rm+mD/DYCjyB/xuXIsO4XMWZ9a4E3UzxmZMBPgAeQ8PUm+dUnRfkNgAuBQym/6Baw/b4Ucvsmkfz8qCK/k7BBPLXPOiRdl59vlK5bcozR8QOsPuiBFMtvO/BJwrZOCo7kV58U5Zdh3bAPpzzl4WTspk1p1geSny++8lvA9vruFfl85k2X5bcEfABrJFx2v7ox7ijCd1FYBD5GcYxAne2XuSD51SdF+YE9GZ5E+YCd4pInSH6++MpvGXg91qaoUzf7KroqvyrVeNysr2oPSl/OwALqygJtLiThKE+H5FeflOVXdvEtYbOBFJfBUpLfCvB+2i2/Pix5Qjfl5/rlLXh+fwZcABxG+M96AUubKHuI8n34njuSX31SlZ9b+lwgP+Uh1SVPkPx88ZHfEJs1PJg0P+uQdE1+ruzgofhdS65Z7RHEaRp7MvD0knPxGXuSoY/y+zlwUIBjpSo/sC7cL2B6oesMy+3bnzRnApKfHz7y61rnhiK6JL8h8D5s7973OloDvJw4rYOGWMPcO5ecyxrgm8AjI5xDcCS/+qQsv6KuzctYvb1Ul8EkPz985LcWeA1pFTGIRVfkNzlbX8HvcxsAZ2G1PmNwMnadFY0ZsbpHREPyq0/K8nMDwcHsvPxwBjYjSBXJz48y+fk0G+0SXZCf2+M7BH/xuTJiPulNdc/pdMp7fbYm0MUh+dUndfltA05kx6gv3+WLeSL5+VEmv9RaVcWm7fJbAt5BtaLjbjx7BnH2+aBaz8CXUL+naONIfvVJWX6O89hx/X0t8Crglkh+PrRZfi6/rywhuSmyia8rq/5uhR3voZWc35e9fhvlN8T26v4Kvzw+Rwb8Ers2Yy0zuspAZe3OYvUMjIrkV5/U5edKHB3J+KmwDfUdJT8/fOT3WebbvihjLLstWCTgdVgSNFi/t90nvv+WWNDEbqO/32XilyNvObCN8lvCqrYcBOxKNfFtxlqRxZppuZWDsvEib5Upefoov59gLXxmpQ3ym2wmuQi8i7SXPEHy86VMfkvY9TmvWf4AuBm4FMs9Ox+4BLgJuDzn/+w3+rob9hnvh1WmuRuwN3A7TIq7Y5KEsQzbJL8F4G+xVZnbseNsuIwBVlg6pvjAP1hqlkbac0Xyq0/q8nNswtqPrMPW5FNe8gTJz5cy+S1je0jzuDbdgPiv2NL7RdR/LzJs2W3f0Z8PwIo7H4QFYewH7DE65jWYFFKV3wJwAmPpVY24duI7wfN4dfGtKrP6AbtVSH71aYP8Juv8vRab/aV6ro62y28J66wxb/mtA/6BZpc83TLnWdg1F/Pnd1J8MCbDPwfuBPwL6clvAXgd8GfYvp5bxq3y/qzBtmxeTPyamRuAJ+CXWN/KWR9IfrPQFvldC3weC4U+gDSCH4qQ/Pwokp+7Np9Os5/3AKvmv9zgMScZYg1cQ73vvvI7ip2F5GZ5h2Gz0zUT51Xl/NwDRVNpBG7FwKd7xPWEnWk3iuRXnzbIzzEZVZc6kp8fZfL7As2mObjCCk+mRRF/JfjIbzsW7HE5NrM7ALgPtkc5OcOrei24e/Z6LHCpifZAQ2wM9Y063YQ1w27l5y351adN8msTkp8fZfL7BnadNyE/Nwt4OS3K8/LAR35gP/tkEA7UE57DRVD+ElhPM+9pBpwD3A+/ZrlXA8fTkmou0+ij/H5AmOUDyS8Okp8fRfJz709TOX4Z8G0s2bqVs4AcfOUXamXFRX3+HvgO8I80s5eWYdfs4z2/dwvwceD5MU8qNn2U3wWEyXWT/OIg+flRJr+v0ky/RhfxdyotaGNTEV/5zYrb17sB29v7CPZ+NjE4Z1j/v+PwqwHbyoT2aUh+9ZH84iD5+VEmv2/QTDeHARZk8kJavASWQ2z5OeltxXIgT8E6pTcplXVYBxifZsdueTv5Lu0+9E1+AN9H8ksZyc+PMvmdSzPVXVod7l5CLPlNSu8XmPA+R/Pv3zJW7nBf/LtHfJiWL3c6+ii/1fUu6yL5xUHy8yMV+fl2lG8joeU3GH11lW/mMdNzuELaVcR3PnG6xM8Fya8+kl8cJD8/UpBfZ4IfcphVftmqr78DvouNG2cyP4ksAu/F//pwS9uTdYJbj+RXH8kvDpKfH2XyOx/LNYstv+uxcm6tK2/lQRX5TetKsRUr5P0DLPn/VOY/a1oCPoB/Ll+G/QzPoWN7un2Un6t1OSuSXxwkPz/K5PcdylvRzEqMYtIp4Su/7dgMeCtWuPv3wI+woJBTmb/wHMvAW4Bb4S++rkbySn4zIPnFoQvy+wjVixZXJZVlzzrJzsM4p/N/hCpx5iu/TVjx7q8B3yK9FIAMeCVWbq2K+LZgKTPHk97PNDN9lN+XsM7EsyL5xUHy8yMV+V1JtTQH187nNrFOCtvPChGKP0ttz1Rw7/fjse4XVcR3Li0uX1aG5FcfyS8Okp8fqchvMzYz8B38F7DzvmWEc3ElxUI1Vm2ik3tMFrEqMQfhfz269/H72OfamQCX1fRRfmdjwpoVyS8Okp8fKSS515FfBvwU/xD7qucTsqt4m+W3Dpu13ZnqzXIvxAppd1Z8IPnNguQXB8nPjxRqe9aRH8A3gYOJ8/64Lgt9ld8QW/Y9jOqNq9dgFbCeQEeXOifpo/zatOxZ5YmtKWK3R0pNfh/Fyj/5/rypyO9zwCGkKb8zsNqQkl9YXMWWO1B97FgD/JgwHW9aQR/l93nsYp2V2PLbjoUZh94bmZXfYxvne0R6fcnPj7KWRl/BupynKL/1wN9EOaN+ym8BSzV58OjPVT5zN3aFqnncGiS/+sSUn8uf+ir2hOxTbT02kzk/jwXuGuk4KcnPdSZ/dsn5TJKK/E4DjqAZ+Z1AtcF/CSvrFWNlo0/yW8D29g7HP4VhEhfVuRErVj3vMaZRJL/6NCG/f8U2rZuozl/GALgCeAPwCmwjPcbFI/n5UVZT8yTs2mkiz+/VVGu4uoAF5MR4j7ouvwyL3jwOeDIWOOTOo8prrAD/i5Wme1nF/98JJL/6xJaf64y9RPwneB8GwNeBd1OtIG5VUpPfFz3OZ5JlrNzXPCu8AKwF3kyaFV4yrLBzjAo0XZVfhtXWPBJbDRpi11id2d4K1k3ifXSzMo8Xkl99YsvvRuyJ7NbAa4k/kyg7ny1Y08vzsKd8n/5fdUhNfl8HHldyPpOkIr8mzmOW2p7nEycatWvyG2IPwEvAA4F9sPe9zvs2wDpKnAu8jXQT8xtB8qtPbPltwRJUf0S1CuwxmGxYyuh8+iK/C4FDS85nknWjX7FvrDL5uQLGt4p4LrPUfjwDeAyS3zQmZ3n3A+4O7Ildj3XfrwFwFbbMeSI9SGUoQ/KrTxPyeyu2dPUF4OHMT34Z8G1sY/240TnFGlRTk1/VVi6nAE9n/n30FrCgl5j7xe46/Qw206zCeuxhamvgc2qz/BaxNKyDsc/tNtiKjztOHQZY4v+F2ApSr2d7k0h+9WlCfh/EnqjXY9KZR9Tn6p5ta7FcoqoJtL5Ukd+9Ip3DJBnwYvwCOjLge8RPLody+TWZ6P5t4BlUm03E2pNsk/zcDO9ZwL2B/YDdsJy7WfNpXbf432F7eyej2d4OSH71aVJ+S1igSewWNdOYXPL8d9KR3+ew2U1sBsDF+CX/LgEbaKbij4/83kv8YKkBFrzyDKqVw1rEZqah9yTnIT+fwtYuSvNB2DL6Aja7uzX2Hk7rB1gHJ72b6XBHhhBIfvVpQn5utjUEPoHdOPNgsgHwOuAl9Ed+YIPTZym+bhax3DXfyvmzUiY/sBWD52HnH4u66Q5D7H4NvXzepPxcLdGXYPcI2Oxt/9HXu2DVVu7EWHRrGO/duZ87xM/vojhvwiq1aImzBMmvPk3I7zRs8IL5LH2unoGCye+lEc8jRfnBeAZ4LnAmNsiAPZA8EPgLYFeaEZ/vXlvsWbpjOxbAUiUfEmyQDr0n2fTMD6zT+VbGy5W7Ynt1GTsGqbiuEyFxr++k90GqPYT0lj7Krw2FrafJzy197kOz8rsaG2DdU2RsCfvIL8OSpO8b4fhFuOCBm0dfdxn92pU4A1sevvJbpJlI4bpLn5uw5eS2y2/a/R/zWnBLm1uBG4D/wq6F3ubs1aGP8mtLYevt2AzDzVLnNeD/EHjoxJ9Tkd9XmN8y8OrPe15BSJMz8mkMgU9j4fKxB+NtmCyqpDycjF3fbZdfU0zu5/0Guzf/HUs16dRA3gR9lN8mrDblrDQtP7CSVc+kmYT3vAFtPfCciOfgIz+weoSHEnc/K1WqJJc3dc24wKh/wn/ZbR1WKi/k/dM1+TnhrWDLq7/GHvzOQnt6MyH51acJ+X2FHWepTSQuO1zpqkex41LWyZic5i2/DdjnOM/KN/OiSlmxtZhkmrpmNmMz0iL5uKolawmfrtIV+bmHuq3YQ8UF2CzvPDreZLYpuiY/n5JJbZLfOex8rufTTH6bq27y0FV/fwrwJOYvv9gz0JTJgCsZp58UsYBFCt+NZt4nV/Xlx1h1op+N/v52wG2xSMi7YgKM0RarrfJzM7wBtqR9FbaXtxFLWdiMUhaC0kf5TYbtz0Js+cF0UcfshTbJAFsyW72HE3vG5Su/tcBrSKPdU9NkwM/xDzDZgCVTN7VE7JbptrPjvThgx5y2GJ9bW+TnZAfjmptXA98FvoYJ7yL6d203Rtfk902Ku1dnhGva2IT8pol6iD1Rxxz0XUDF3lP+7XRsKTTWQOorvyXi1hhNnSoPccvA65nPexUqeduXkPLbADy+xv8rGg/ce7AVawx9MSa5U9FyZqN0TX5lodMZti+4eimvDvOSH8SriO/IW/LMsDqjMQNNfOXnalfu7/G9XWJaGozP/zmHZvMi50VI+Z2BpYv4Hnf177cwzsG7EfgV1hPzXKwggpYx50jX5LeR4gLQGfAT/EpVldGE/L4PHMbOg/s6rKJG6KLAjgHwSnYOpmgixcBXfmBLQ/NKd5gXk70eqyQzxy5OkAoh5beR4lUi91l8F8u3cxVWrsMaxf4CuAT4FhJdcnRNfmVtUtxeyUEBjtWE/H4KPICdB6shtlwSY9/NRRIezM43rMsbi5lrWEV+rnxX7N55KZEBv8QeiqoMqBm2rNZU4Mu8CCm/TRRf6wNMbgcHOJZomK7JbwPwZPJnRBm29PDHAY7VlPwezfRBrmx/sy5rsA33aRGxTZQVqyK/Bay+ZRNh/Kngih3UiVhehzVI7nKEbEj5lUVW520PiBbQNfmdBBxL8cxvM3CPAMeKLT+3RJsnv/VY0euQ8stGr/cqpuePNdFKqIr8IP7+Z0pMFlKuU7+xyZZL8yKU/HxmygNsSTNE9LhomK7Jbx3wDxTL70qsEPGsa/BNyO/nwCOYfq6LwEcJW7R4gG3IP5HpkWcpyq/sM+8S7vOZ5eFtCbtuurpUHEp+Q2yGXRRQtQbbFwxRLlE0TNfktwy8g3wZuULNRzB7WHET8vvV6PWnnatb/gpZGHgAfJHiHnFfAw4IeMzVVJUf2B7Y3nRfgGuw4uZV6mdOYwP2gNPF9yuU/BaxakpFheQHwCep3sVeJEDX5FfWINMFcxzD7HXx5i0/sKXPvw50fBdC/1byB45U5bcMvItuDuaOAXbt3pHZZ2wZlisaup1QCoSS3zLWab5oP3kFeD+zP4yIOdA1+S1gg3NeOHfdMPFpNCG/zeQvQYLJ/hTCzHoGwGWYePKOt4Alue8f4Hh51JEfxAsASoW8ijt1WcAKp9+ebr1noeRXVkHI7b++GrUSaiVdlF/RDe3bCsaH2PJzVfKPJF9GLvUgxNKnW0Y9lvz90Cb6w9WVX8gHgdRw/fIWCLtP12TR66YIJb+y2rFuLDmG8vqqIkG6Jr8hlvic19mhTnWMPJqS33MpXqINkevmihG/jeJBI2X5wXy63cdmgBU5fjVxOnSvwyTYBQG6aOW3MLv8yuqhZlgy++GoLFkr6Zr8fIJAtmO5YbN2c09FfiFqXLolzxd7HOvdxF0qm0V+7jOJ2XWiSQZY5ZBTibevlGH7vM+k3XVSB9g1+RvgBGabjbkyfmXVXa7GxhpVb2khXZTfaVg0Z+zODk3I7yrgeIpv5AVMfrN0617BpFcmnSYKJM8iP7DZ/3uxz7fNAnTi+xTwAuJ3Yn/x6Dh3GR2rLe+b645wFZZzdwq29THL+buUnnsWfI+r7vJIJL9W0jX5gS19HU/+xV+WPO5LEwEvV1MuP7BAiGdRb+mzSlfwNsgPbPB6E1btZw/atwc4AK4B/g2ryNLUTbqI1XR9IHYtpfy+Zdg5/gFL3P8kdp+EENEC8FlgX8qruxxa8D0iYboov7ISTi6K8nhmS3doQn7XYoNR2V6Pk1KdYI8Blif3IsrfjyYCJELID8azmb/H3pc2zGbcLOYyLGjjVJo/5yG2h/wC0nzf3B7czcB/YA9+FxB29uWT5jAAzsLu/5TeH+FJF+W3hCWn5l24TipvYrYQ5Un5DXKONQtV5OdqblYN9XdNR32728eUnzuXUPJzuIjYQ7AHom0BXzsUbhZzM7ZkdwLzX0obAv8MPA77vGE+Ipxs+roNW948G7sOY71HPoFTGba8rhy/ltJF+bkli7yIxFDpDk5+T885zqy45cg34Cfpk7CghSr7XFWWPCF+NGVZhZlZWMDex/sAe9J8k9VJVh/7OqxG6ctIL3LQBcQcju0H7jbx944Q79/q1RP3mjdhgV/fwx4CZy1O4YNPpOc24GiU5tBauiq/j1BcvDdUxOda6lXX9+Uq/G/4RWy5Zlr39SKuwJYGfZ6i6x6jChuBdxJPSIvYA8uh2OzmFljZsNWz95DHd7MXN3Paig3ql2P9EU8lPelNw71398aq/OyKvX+D0S8nsLJtgJVVX7ePfrnmr1divfAuwpYWmxCew2cVxT00Hk2z5yYC0kX5uWi/x1C8ZPEDbG+jDYOOCM8QeDBWQecewJ2xGaEb0NdMfO8KOw7u7u/yyCa+Z8vo183YDO8SxoP6l0teJ2UWsEbCB2F5tXthD0W7YisDa/L/K1uxvNKbsQe8K4BfY+/Ledie/LyWfX1yWX2qIYnE6aL8wK86w2ZmzwcS3cEN5vthXStus+rf92Y8uK9hPLhPG+RvYDw7uAIb1L+GVWnp8mA5xCIkwd7H3Vb9+02jr5ePvs5Tcnn47GsPsGXqJ5Pe+QtPuiq/ZSxaLq/dT9X9NCEyLLl/X6YP7JNMDvIpDvAiH5+0IdfN4dkF3yMSp6vyW8T2jfKq1rsN6zPQBSyEMIbAJ7Dl8KL9PhW07gBdlZ9P1RO3dHE83V6KEkL4UfbQDOMUpOeiLZNW01X5wXj5Ii9c2XXFnjXZXQjRDZax4u5F6UKuw8Yz0ENzq+my/NYCr6J436+seasQoh/45u0OgK9T3PpLtIAuy28R6+5d1HhVF7IQAmyr5GPkt0ODsP1AxZzpsvzAEqYPo3gJQ/k6QoglrNhAWUmzq4nXW1E0SNfl55Pvp8gtIfqNW/J8GsWR39rv6xBdl59rvroPxbO/b2G1Czv9ZgghpjLEmmAXRXk6NmHFvjVWtJyuyy8DzgEOpngp41rgUehpTog+4hPlmWEl2U5F+32doOvyAzgZ29MrC18+CV3UQvSRjcDDKZ71ZVjB7Rei/L5O0Af5lfX3g3HO3z2aOikhRBIMsSL3Pj0qv4/qeXaGPsgvw3qB3Yvii3sFK3StKC4h+sM64B8on/VtAU7DOsGIDtAH+YFFfT6P8mK1FwP3b+qkhBBz538obl8E4xSH49GSZ2foi/wWsA7he1G8ob0FOAZd4EL0gSUssd2HHwIPjXguomH6Ij/w29R2FV9idmcXQqTBNynu2A7jXOCTUUBcp+iT/JaADZjgytIeVLFdiG6zhCW259X+dbglz/ujQJdO0Sf5AfwY/0RWzf6E6C5fBR7k8X1rsFWjp8Q9HdE0fZPfeuD5lC9zXAu8EkV+CtFFloE3U57ekGFjxaGoAEbn6Jv8hsB3gNtTPvs7D5U8E6JrZMAXgId5fK8iwDtM3+QHNvt7IbC14Hsy4HrgDajgtRBdwnfWBya/F6EVoE7SR/ktAJ+lPLdHFdyF6BYLWNRmWYQnjGd9D0CrP52kj/IDm/0dT/l6/zbgDODZJd8rhEifdcBLKe7ZB2p11gv6Kr9F4J2UR34OgKtQZQch2s4C8AngAPxnfY9G6Q2dpa/yA+vi8CyKS56B3Qjno4K2QrQV16z2qNHvy753C/BW4E2Rz0vMkT7Lz/dJUBUehGg3y8CJwJ74zfouBJ6AHnY7TZ/lB7b3dxzlewAD4Dps70/Ln0K0hyFwNnAg5eJTlHeP6Lv8hsDnsFlgGer5J0T72IDN4nwHuk3AsWjW13n6Lj8YL4mU1fgDE+BZqNSREG1gCfgo5fv6YPf271Cn9t4g+Rkb8av44DbDP4j2/4RImSFwLuX5vDC+rz+DPQyLHiD5GVXKnmlfQIj08WlX5MiAn6DUhl4h+Y1ZBt6O/xLJFVj+35cin5cQohobgCPxu5fVxqynSH474tPwdpKfYp3fVf5MiPmTYfl5x+K3h5+NvufjwPPinppIDclvR3zrfsL4xjkPWIsEKMS8WQv8PbAXftGdqt/ZYyS/namSEOsS4M9B4dFCzJMlLG93f/zFdxV2v2vroodIftPxLX0GOwrwcR7fL4QIyyLwLuDO+N1/LrrzH1HQWm+R/KYzBD6M//7f5BLoIyOelxBiRxaA0/Cf8bnu7B8FXuD5f0QHkfzyqVIFHuymyrAi2D45g0KI2ciwoDOfPXrHAPgW1qdT2xQ9RvIrZgl4N375fw61QxEiPgvAmVS7N10+nyK0heTnwTosiuxW+C+RDIDLgBejzXQhQlPnoTQDfgW8CN2TAsnPl5OAp1He/WGSDNgMvANrnKs3WojZyLAuLP9EdfFtBk5AiexihOTnzylYQWufCFBHBlyNJdGeiJZBhaiLS2B/Jv55fO7/XQn8C4rsFBNIfv5kWFTZEdiNV2UJ9AbgP7HQau01CFGNIbaC8ij88m8dA+AarCO7xCd2QPKrRgZ8AThs9OcqT5/bgEuwm/CU8KcmRCdZxB4aDwJuQfWHztch8YkpSH7VmcwBrDIDzEZfrwU+jXKMhChjHfA3wD6jP1cR37XAG5H4RA6SXz3qChDsxrwZuBSrQ6jIMyF2xN1fD6HabA/s/roOtRwTJUh+9RkC78WWZQZUu0HdLPB6rJD2OhQMIwRYWtHfUn22B+rGLiog+c1GBnwIeBLVn1Dd/8+w3oBKiRB9ZgF7mDwEi6j2DWqB8cPkz4GXoNUU4YHkF4aTgKPw6yE2jQGwFfgB8EHsqVUzQdF1MiyQ5W+BxwK3pvo2wmQwmSq3CG8kv3Csw4JY9qbaU6sjw554r8MKZH8SSVB0lwVsefIvsKLUruB0FVxE53nAy5D4RAUkv7AsAy8H7kL1J1iHWwq9CqsR+mXgc+jGFt1gEXgMcDjwR8Aa6j0suhy+TwOvQQ+JoiKSX3hcXtIhVA+EmWQyKOZXwLnAGWg/Q7STJWxr4FDgDsCu1HtAdA+Hv8TqeyqiU9RC8ovDAraP8XhgD+o92TqcBLcAv8dmgxtRcIxInwwr7v5Y4D7AbbDAMJhtb/wc4G3oQVDMgOQXD3fjn4D1G6u7DDr5em5f5CasXuF3gQ1Yaxd9kCIVFrDr/lAsJWgPxqsgda9Tt8z5b6hOrgiA5BcfF8J9/9GfZ5kFOtxscAV7Ev498H3ga8DH0MAgmmcJeCJ2vd8DE97kdVqXwejrxcCrUf6eCITk1xxrsafhO2CDQqg33s0IHdeOfl0MfAOLhPvy6N/0YYtZcdfuEnAkcDAW4LUXFrwCs69yuOPAuCvK3834ekLsgOTXLK46/aOB3QgrQcekDFewvcLrsOjRX2Jl1X6E5UVdOvH/Ngc+DzHmd6v+nPJNl2G98gD2HX09AAvg+lPgQGzvbi/G6TkQRnju+AA3Yg9ux6KVDBEByW8+LAPPwQaSW47+LtYHka36ug1bStqGDTBbsD3ELaO/u3n0fddFOp8+cPPE72/CInYB/oC95+69/T02Swfbz3K4wf6mKa99+Yzntt/E73fDHsjAEszvipUVuxsmvt2xFkJ7MJ7VOULJzjEpvcuwzieK5BTRjN5DJgAAA3xJREFUkPzmRwa8EngcJkG3R9LUB5Ll/F40zzbsc98+8efto19bR3/eij2gZKPfOyZFm8euo6+7YNGWa0a/33X058Hoz9Oug5VVX0MzGc38ayySWQEtIjqS3/wZAn+J1Qe9D3Ar6lW7EO0n7yEkxsPJ6hu/6YHALc/fzFh6p6JiDqIhJL90GGJBBEvA/UZ/3oXwy0tCzBO3T3gjtuf8KVTBSMwByS89XLHf44A/B+6FLYmCRCjai0tZuAb4L+AzKC1HzBHJL22G2Czw6cBhwJ3YMbpu8qsQKTEZdbwNk9zZWIm+L6PrVswZya9duEr4D8Fyq27BWIaT6EMVTbM6gGorlqP3X1gNTiWni6SQ/NqLC5R5CHBvLPfq1oyj9wYUR+8JUYfV15SLUnVl934L/ARr8izhiWSR/LrDAvAgbL/w7lie1t7AbbHQ9gFjMcJYjpODWdWLQRdP+ymKJF1dnsyV03OpF9dhuYuXYHVmL0TCEy1B8us2bs9wfyy5+S5YebVbYgnOe2O5Xrszzv2CsSyZ+Lp6eXWA6AKTKTV5+YU3YpK7GrgCm9ldiEVrXoQegkQLkfz6iXuivz02Q9yPnat9gOUcAtxuymvsGe3sRNNMVpwBqzpzDbaEeRNWVUaSE51C8hNCCNE7JD8hhBC9Q/ITQgjROyQ/IYQQvUPyE0II0TskPyGEEL1D8hNCCNE7JD8hhBC9Q/ITQgjROyQ/IYQQvUPyE0II0TskPyGEEL1D8hNCCNE7JD8hhBC9Q/ITQgjROyQ/IYQQvUPyE0II0TskPyGEEL1D8hNCCNE7JD8hhBC9Q/ITQgjROyQ/IYQQvUPyE0II0TskPyGEEL1D8hNCCNE7JD8hhBC9Q/ITQgjROyQ/IYQQvUPyE0II0TskPyGEEL1D8hNCCNE7JD8hhBC9Q/ITQgjROyQ/IYQQvUPyE0II0TskPyGEEL1D8hNCCNE7JD8hhBC9Q/ITQgjROyQ/IYQQvUPyE0II0TskPyGEEL1D8hNCCNE7JD8hhBC9Q/ITQgjROyQ/IYQQvUPyE0II0TskPyGEEL1D8hNCCNE7JD8hhBC9Q/ITQgjROyQ/IYQQvUPyE0II0TskPyGEEL1D8hNCCNE7JD8hhBC9Q/ITQgjROyQ/IYQQvUPyE0II0TskPyGEEL1D8hNCCNE7JD8hhBC9Q/ITQgjRO/4/0QmMNqM93uYAAAAASUVORK5CYII=) !important;filter:none !important;mix-blend-mode:normal !important;background:transparent !important;background-color:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important;height:38px !important;max-height:38px !important;width:38px !important;max-width:38px !important;object-fit:contain !important;margin:0 !important;padding:0 !important}",
    "#topUtil .right:has(#topbtn1){background:transparent !important;background-color:transparent !important;height:auto !important;overflow:visible !important}",
    "#topUtil .right>a:has(>#topbtn1),#topUtil .right>a:has(>#topbtn1):hover{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;height:38px !important;min-height:38px !important;max-height:38px !important;margin:13px 0 0 10px !important;padding:0 !important;vertical-align:top !important;background:var(--tk-grad) !important;background-color:#ff2e93 !important;border:2px solid transparent !important;border-radius:var(--tk-pill) !important;overflow:hidden !important;text-decoration:none !important;box-shadow:none !important;line-height:1 !important}",
    "#topbtn1{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;height:38px !important;min-height:38px !important;max-height:38px !important;flex:0 0 auto !important;line-height:1 !important;padding:0 18px !important;margin:0 !important;vertical-align:top !important;text-align:center !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-top) !important;letter-spacing:var(--tk-ls-display) !important;box-shadow:none !important;background:var(--tk-grad) !important;background-color:#ff2e93 !important;color:#fff !important;border:none !important;font-weight:400 !important;font-family:var(--tk-font-display) !important;overflow:hidden !important;white-space:nowrap !important}",
    "#topbtn2{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;height:38px !important;min-height:38px !important;max-height:38px !important;line-height:1 !important;padding:0 18px !important;margin:13px 0 0 10px !important;vertical-align:top !important;text-align:center !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-top) !important;letter-spacing:var(--tk-ls-display) !important;box-shadow:none !important;background:transparent !important;color:#fff !important;border:2px solid #fff !important;font-weight:400 !important;font-family:var(--tk-font-display) !important}",
    "#topbtn1 p,#topbtn2 p{margin:0 !important;padding:0 !important;line-height:var(--tk-lh-single) !important;color:#fff !important;font-size:var(--tk-fs-top) !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important}",
    "#topUtil #topbtn1:hover,#topUtil #topbtn1:hover p{background:var(--tk-grad) !important;color:#fff !important}",
    "#topUtil #topbtn2:hover,#topUtil #topbtn2:hover p{background:rgba(255,255,255,.08) !important;color:#fff !important}",
    "#topUtil .right>ul{left:calc(100% - 18px) !important;top:9px !important;margin:0 !important;padding:0 !important;list-style:none !important}",
    "#topUtil .cnt_bbs{display:flex !important;align-items:center !important;justify-content:center !important;min-width:18px !important;width:auto !important;height:18px !important;background:var(--tk-grad) !important;color:#fff !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-xs) !important;font-weight:700 !important;padding:0 5px 1px !important;box-sizing:border-box !important;font-family:var(--tk-font-body) !important;letter-spacing:0 !important;line-height:1 !important;white-space:nowrap !important}",
    "#topUtil .menuTop_s{background:var(--tk-dark) !important;background-color:#171321 !important;border:none !important;border-radius:0 0 12px 12px !important;box-shadow:none !important;overflow:hidden !important;padding:6px 0 !important;box-sizing:border-box !important;min-width:180px !important}",
    "#topUtil .menuTop_s ul{background:transparent !important;margin:0 !important;padding:0 !important;border-radius:0 !important}",
    "#topUtil .menuTop_s a,#topUtil .menuTop_s p{color:#fff !important;background:transparent !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:1.4 !important;letter-spacing:0 !important;font-family:var(--tk-font-body) !important;text-align:center !important}",
    "#topUtil .menuTop_s ul:hover{background:#2a1420 !important}",
    "#topUtil .menuTop_s a:hover,#topUtil .menuTop_s a:hover p{color:#ff8fab !important}",
    "#topUtil p,#topUtil span{font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;line-height:var(--tk-lh-single) !important;font-size:var(--tk-fs-top) !important}",
    "#topUtil .menuTop,#topUtil .menuTop *,#topbtn1,#topbtn1 *,#topbtn2,#topbtn2 *{font-family:var(--tk-font-display) !important;font-size:var(--tk-fs-top) !important;font-weight:700 !important;letter-spacing:var(--tk-ls-display) !important;line-height:var(--tk-lh-single) !important}",
    "#topUtil .cnt_bbs{font-size:var(--tk-fs-xs) !important}",
    "#topUtil #topbtn1,#topUtil #topbtn1 *{line-height:1 !important}",
    "#topbtn1,#topbtn2{position:relative !important}",
    "#topbtn1::after,#topbtn2::after{content:'' !important;position:absolute !important;left:-10px !important;right:0 !important;top:100% !important;height:16px !important}",
    "#topUtil #badge_sum{position:absolute !important;z-index:3 !important;top:-6px !important;right:-6px !important;left:auto !important;margin:0 !important;padding:0 !important;width:auto !important;height:auto !important;background:none !important;border:0 !important;box-shadow:none !important;line-height:0 !important}",
    "#topUtil #badge_sum:empty{display:none !important}",
    "#topUtil #badge_sum .badge{position:static !important;float:none !important;margin:0 !important;display:flex !important;align-items:center !important;justify-content:center !important;min-width:18px !important;width:auto !important;height:18px !important;padding:0 5px 1px !important;box-sizing:border-box !important;background:var(--tk-grad) !important;color:#fff !important;border-radius:var(--tk-pill) !important;box-shadow:none !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-xs) !important;font-weight:700 !important;line-height:1 !important;letter-spacing:0 !important}",
    /* 1. 상품 헤더 */
    "#goods_head .making{color:#ff2e93 !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important;line-height:var(--tk-lh-single) !important}",
    "#goods_head .goods_num{color:var(--tk-sub) !important;font-size:var(--tk-fs-body) !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#goods_head .goods_title{color:#171321 !important;font-size:var(--tk-fs-title) !important;line-height:var(--tk-lh-title) !important;font-weight:800 !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important}",
    "#goods_head .goods_title a{color:#171321 !important}",
    "#goods_head .goods_title span{color:#ff2e93 !important}",
    "#goods_head button,#goods_head input[type=button],#goods_head input[type=submit],#goods_head a[class*=btn]{background:#fff !important;color:#171321 !important;border:var(--tk-border) !important;border-radius:var(--tk-pill) !important;padding:8px 16px !important;min-height:38px !important;font-family:var(--tk-font-display) !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;letter-spacing:var(--tk-ls-display) !important;box-shadow:none !important;cursor:pointer !important;line-height:var(--tk-lh-single) !important}",
    "#big_img,#big_img div{background:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important}",
    "#big_img img{border:none !important;border-radius:0 !important;box-shadow:none !important;display:block !important}",
    /* 2. 프로필 */
    "#profile{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius) !important;box-shadow:none !important;color:#171321 !important;box-sizing:border-box !important;padding:24px 0 0 !important;margin:0 5px 18px 0 !important;overflow:visible !important;position:relative !important;text-align:center !important;width:100% !important;max-width:100% !important;display:flex !important;flex-direction:column !important;align-items:center !important}",
    "#profile>*{float:none !important;clear:both !important;flex:0 0 auto !important}",
    "#profile .icon_wish{position:absolute !important;top:14px !important;right:16px !important;margin:0 !important;padding:0 !important}",
    "#profile>.face{margin:0 !important;padding:0 !important;text-align:center !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;float:none !important;clear:both !important}",
    "#profile .round_face{margin:0 auto !important;border:2px solid var(--tk-line) !important;box-shadow:none !important;display:block !important;width:116px !important;height:116px !important;padding:0 !important;border-radius:50% !important;overflow:hidden !important;background-size:cover !important;background-position:center !important;box-sizing:border-box !important}",
    "#profile>.nic_name{margin:16px 0 0 !important;padding:0 !important;text-align:center !important;font-size:22px !important;line-height:var(--tk-lh-title) !important;font-weight:800 !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;float:none !important;clear:both !important}",
    "#profile .nic_name a{color:#171321 !important}",
    "#profile>.brief{margin:8px 0 0 !important;padding:0 8px !important;text-align:center !important;color:var(--tk-body) !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;float:none !important;clear:both !important}",
    "#profile>center,#profile center{margin:14px auto 0 !important;padding:0 !important;text-align:center !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;float:none !important;clear:both !important;display:block !important}",
    "#receive_Y{display:flex !important;align-items:center !important;justify-content:center !important;flex:0 0 auto !important;width:max-content !important;min-width:0 !important;max-width:100% !important;height:auto !important;min-height:0 !important;margin:0 auto !important;float:none !important;clear:both !important;padding:3px 14px !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;line-height:1.5 !important;letter-spacing:0 !important;box-shadow:none !important;font-family:var(--tk-font-body) !important;white-space:nowrap !important;box-sizing:border-box !important;gap:6px !important}",
    "#receive_Y::before{content:'' !important;width:8px !important;height:8px !important;border-radius:50% !important;background:#ff2e93 !important;box-shadow:none !important;flex:none !important}",
    "#receive_Y img{display:none !important}",
    "#profile>.after,#profile .after{margin:14px 16px 0 !important;padding:0 !important;display:flex !important;flex-direction:row !important;align-items:center !important;text-align:center !important;color:var(--tk-body) !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;width:calc(100% - 32px) !important;max-width:100% !important;box-sizing:border-box !important;float:none !important;clear:both !important;flex-wrap:wrap !important;justify-content:center !important;gap:8px !important;list-style:none !important;letter-spacing:var(--tk-ls-body) !important}",

    "#profile>.contact{margin:14px 16px 18px !important;padding:14px 12px !important;background:#fff0f4 !important;border:2px solid var(--tk-line) !important;border-radius:14px !important;color:var(--tk-body) !important;box-sizing:border-box !important;text-align:center !important;font-size:var(--tk-fs-body) !important;line-height:1.5 !important;width:calc(100% - 32px) !important;max-width:100% !important;float:none !important;clear:both !important;letter-spacing:0 !important}",
    "#profile .contact ul{margin:0 !important;padding:0 !important;text-align:center !important}",
    "#profile .contact>ul:first-child{margin-bottom:6px !important;color:#ff2e93 !important;font-weight:700 !important}",
    "#profile .contact a{color:var(--tk-body) !important}",
    "#profile .face a{display:block !important;width:fit-content !important;margin:0 auto !important}",
    "#profile>.after>div,#profile .after>div{display:inline-flex !important;align-items:center !important;justify-content:center !important;gap:5px !important;flex:0 0 auto !important;float:none !important;clear:none !important;width:auto !important;max-width:100% !important;height:auto !important;margin:0 !important;padding:5px 12px 5px 6px !important;background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-pill) !important;text-align:center !important;box-sizing:border-box !important;line-height:1.2 !important;font-family:var(--tk-font-body) !important;letter-spacing:0 !important;font-size:var(--tk-fs-small) !important;font-weight:600 !important;min-height:0 !important;white-space:nowrap !important;overflow:visible !important}",
    "#profile .after>div:first-child{background:#fff0f4 !important}",
    "#profile .after>div:last-child{display:none !important}",
    "#profile .after b{display:inline-flex !important;align-items:center !important;justify-content:center !important;min-width:22px !important;padding:2px 7px !important;background:var(--tk-grad) !important;color:#fff !important;border-radius:var(--tk-pill) !important;line-height:var(--tk-lh-single) !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;font-size:var(--tk-fs-small) !important}",
    "#profile>.clear{display:none !important}",
    /* 3. 상세 옵션 */
    "#goodsInfo{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius) !important;box-shadow:none !important;color:#171321 !important;box-sizing:border-box !important;padding:0 !important;margin:0 5px 18px 0 !important;overflow:visible !important;width:100% !important;max-width:100% !important}",
    "#goodsInfo .head{display:block !important;width:100% !important;box-sizing:border-box !important;margin:8px 8px 0 !important;padding:0 16px !important;height:48px !important;line-height:48px !important;background:var(--tk-dark) !important;color:#fff !important;border:none !important;border-radius:12px !important;box-shadow:none !important;font-size:var(--tk-fs-head) !important;line-height:48px !important;font-weight:400 !important;letter-spacing:.02em !important;text-align:center !important;font-family:var(--tk-font-display) !important}",
    "#goodsInfo>ul{margin:0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#goodsInfo .left_right_dl{box-sizing:border-box !important;margin:0 !important;padding:0 !important;min-height:44px !important;border-bottom:none !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;display:flex !important;align-items:center !important;justify-content:space-between !important;gap:12px !important;width:100% !important;letter-spacing:var(--tk-ls-body) !important}",
    "#goodsInfo .left_right_dl + .left_right_dl{border-top:2px dashed #e6dfe8 !important}",
    "#goodsInfo dl{margin:0 !important;color:var(--tk-sub) !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important}",
    "#goodsInfo .left_right_dl dl:last-child{color:#171321 !important;font-weight:700 !important;flex:none !important;text-align:right !important}",
    "#goodsInfo>ul.cf{width:100% !important;margin:0 !important;padding:18px 24px 20px !important;box-sizing:border-box !important}",
    "#goodsInfo .left_right_dl dl{margin:0 !important;padding:0 !important;float:none !important}",
    "#goodsInfo .left_right_dl dl:first-child{flex:1 1 auto !important;min-width:0 !important;text-align:left !important}",
    /* 4. 가격 옵션·결제 */
    "#goodsOrder{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius) !important;box-shadow:none !important;color:#171321 !important;box-sizing:border-box !important;padding:0 !important;margin:0 5px 18px 0 !important;overflow:visible !important;width:100% !important;max-width:100% !important}",
    "#goodsOrder .head{display:block !important;width:100% !important;box-sizing:border-box !important;margin:8px 8px 0 !important;padding:0 16px !important;height:48px !important;line-height:48px !important;background:var(--tk-dark) !important;color:#fff !important;border:none !important;border-radius:12px !important;box-shadow:none !important;font-size:var(--tk-fs-head) !important;line-height:48px !important;font-weight:400 !important;letter-spacing:.02em !important;text-align:center !important;font-family:var(--tk-font-display) !important}",
    "#goodsOrder>ul{margin:0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#goodsOrder .goodsTitle_op{color:#171321 !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important;float:none !important;width:auto !important;margin:0 !important;padding:0 !important;text-align:left !important}",
    "#goodsOrder .opBox{background:#fff !important;border:var(--tk-border) !important;border-radius:12px !important;color:#171321 !important;box-sizing:border-box !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;box-shadow:none !important;position:relative !important;float:none !important;display:flex !important;align-items:center !important;width:100% !important;max-width:100% !important;height:auto !important;min-height:42px !important;margin:0 !important;padding:0 !important;cursor:pointer !important !important;overflow:visible !important;white-space:nowrap !important;letter-spacing:var(--tk-ls-body) !important;gap:8px !important}",
    "#goodsOrder .opBox div{background:#fff !important;color:#171321 !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-small) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important}",
    "#goodsOrder .opBox>div:nth-child(3){background:#fff !important;color:#171321 !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;position:absolute !important;top:calc(100% + 6px) !important;left:-2px !important;right:-2px !important;float:none !important;min-width:0 !important;margin:0 !important;padding:4px 0 !important;box-sizing:border-box !important;border:var(--tk-border) !important;border-radius:12px !important;box-shadow:none !important;overflow:hidden !important;letter-spacing:0 !important;z-index:30 !important}",
    "#goodsOrder .opBox>div:nth-child(3)>div{padding:9px 14px !important;min-height:0 !important;white-space:normal !important}",
    "#goodsOrder .opBox>div:nth-child(3)>div:hover{background:#fff0f4 !important}",
    "#goodsOrder .opBox>div:nth-child(3)>div>*{font-size:var(--tk-fs-body) !important;color:#171321 !important;white-space:normal !important;word-break:keep-all !important;overflow-wrap:anywhere !important;line-height:1.4 !important}",
    "#goodsOrder .opBox li{background:#fff !important;color:#171321 !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-body) !important;line-height:1.4 !important;padding:9px 14px !important;border-radius:0 !important;text-align:left !important;letter-spacing:0 !important;white-space:normal !important;word-break:keep-all !important;overflow-wrap:anywhere !important}",
    "#goodsOrder .opBox div:hover,#goodsOrder .opBox li:hover{background:#fff0f4 !important;color:#ff2e93 !important}",
    "#goodsOrder input,#goodsOrder select{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius-sm) !important;color:#171321 !important;box-sizing:border-box !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-small) !important;min-height:38px !important;padding:6px 10px !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#goodsOrder input:focus,#goodsOrder select:focus{border-color:#ff2e93 !important;box-shadow:none !important;outline:none !important}",
    "#goodsOrder .addBtn{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-height:42px !important;padding:0 18px !important;margin:0 !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;box-shadow:none !important;cursor:pointer !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;width:auto !important;min-width:88px !important;height:42px !important;max-height:42px !important;white-space:nowrap !important}",
    "#goodsOrder .orderline{border-top:2px dashed #e6dfe8 !important;background:transparent !important;margin:18px 24px 0 !important;padding:0 !important}",
    "#payment{box-sizing:border-box !important;width:100% !important;max-width:100% !important;margin:0 !important;padding:16px 24px 18px !important}",
    "#payment .totalTitle{color:#171321 !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;float:none !important;margin:0 !important;padding:0 !important}",
    "#payment .totalPrice{color:#ff2e93 !important;font-size:var(--tk-fs-price) !important;line-height:var(--tk-lh-price) !important;font-weight:400 !important;letter-spacing:.01em !important;font-variant-numeric:tabular-nums !important;float:none !important;margin:0 !important;padding:0 !important;text-align:right !important;white-space:nowrap !important;font-family:var(--tk-font-display) !important}",
    "#payment .totalPrice font{color:#ff2e93 !important;font-size:var(--tk-fs-price) !important;line-height:var(--tk-lh-price) !important;font-weight:400 !important;letter-spacing:.01em !important;font-variant-numeric:tabular-nums !important;font-family:var(--tk-font-display) !important}",
    "#payment .btn_qna{display:flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;width:100% !important;min-height:60px !important;height:60px !important;padding:0 16px !important;border-radius:var(--tk-pill) !important;font-size:15px !important;font-weight:700 !important;line-height:54px !important;letter-spacing:0 !important;text-align:center !important;cursor:pointer !important;background:#fff !important;color:#171321 !important;border:var(--tk-border) !important;box-shadow:none !important;font-family:var(--tk-font-display) !important;float:none !important;max-width:100% !important;margin:0 !important}",
    "#payment .btn_order{display:flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;width:100% !important;min-height:60px !important;height:60px !important;padding:0 16px !important;border-radius:var(--tk-pill) !important;font-size:15px !important;font-weight:700 !important;line-height:54px !important;letter-spacing:0 !important;text-align:center !important;cursor:pointer !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;box-shadow:none !important;font-family:var(--tk-font-display) !important;float:none !important;max-width:100% !important;margin:0 !important}",
    "#payment .btn_qna font{color:#ff2e93 !important}",
    "#goodsOrder .orderInp,#goodsOrder form,#goodsOrder #optionPrice{width:100% !important;max-width:100% !important;margin:0 !important;padding:0 !important;box-sizing:border-box !important;float:none !important}",
    "#goodsOrder #optionDiv{display:flex !important;flex-direction:column !important;gap:18px !important;width:100% !important;margin:0 !important;padding:18px 24px 0 !important;box-sizing:border-box !important;list-style:none !important}",
    "#goodsOrder #optionDiv .clearfix{display:flex !important;flex-direction:column !important;align-items:stretch !important;gap:0 !important;width:100% !important;margin:0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#goodsOrder #optionDiv .goodsTitle_op{margin:0 0 6px 2px !important;font-size:var(--tk-fs-body) !important}",
    "#goodsOrder #optionDiv .clearfix::after{display:none !important;content:none !important}",
    "#goodsOrder .goodsText{float:none !important;width:100% !important;max-width:100% !important;min-width:0 !important;margin:0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#goodsOrder .opBox>div:first-of-type{flex:1 1 auto !important;min-width:0 !important;max-width:100% !important;height:auto !important;min-height:38px !important;padding:7px 0 7px 14px !important;box-sizing:border-box !important;display:flex !important;align-items:center !important;text-align:left !important}",
    "#goodsOrder .opBox>div:first-of-type>*{font-size:var(--tk-fs-body) !important;color:#171321 !important;white-space:normal !important;word-break:keep-all !important;overflow-wrap:anywhere !important;line-height:1.35 !important}",
    "#goodsOrder .opBox:hover{background:#fff7fa !important}",
    "#goodsOrder .opBox>div:nth-child(2){flex:none !important;position:relative !important;width:36px !important;height:38px !important;margin:0 !important;padding:0 !important;background:transparent !important}",
    "#goodsOrder .opBox>div:nth-child(2) img{display:block !important;width:36px !important;height:38px !important;padding:0 !important;opacity:0 !important}",
    "#goodsOrder .opBox>div:nth-child(2)::after{content:'' !important;position:absolute !important;left:11px !important;top:13px !important;width:8px !important;height:8px !important;border-right:2.5px solid #171321 !important;border-bottom:2.5px solid #171321 !important;transform:rotate(45deg) !important;pointer-events:none !important;transition:transform .15s,top .15s !important}",
    "#goodsOrder .opBox:has(img[src*=select_up])>div:nth-child(2)::after{transform:rotate(-135deg) !important;top:17px !important}",
    "#goodsOrder .opBox:has(img[src*=select_up]){background:#fff7fa !important}",
    "#goodsOrder .opBox>div:last-of-type img,#goodsOrder .opBox>div img{display:block !important;margin:0 !important;flex:0 0 auto !important}",
    "#goodsOrder .space,#payment>ul.clear{display:none !important}",
    "#goodsOrder li.cf{display:grid !important;grid-template-columns:196px auto !important;align-items:center !important;gap:8px !important;width:100% !important;margin:18px 0 0 !important;padding:0 24px !important;box-sizing:border-box !important;list-style:none !important}",
    "#goodsOrder li.cf .goodsTitle_op{grid-column:1/-1 !important;margin:10px 0 4px 2px !important}",
    "#goodsOrder input.add_price{width:196px !important;min-width:0 !important;height:42px !important;min-height:42px !important;max-height:42px !important;margin:0 !important;padding:0 14px !important;background:#fff7fa !important;border-radius:10px !important;box-sizing:border-box !important}",
    "#goodsOrder li.cf>.right{float:none !important;width:auto !important;margin:0 !important;padding:0 !important;display:block !important}",
    "#goodsOrder #optionResult{width:100% !important;margin:0 !important;padding:0 24px !important;box-sizing:border-box !important}",
    "#payment>ul{width:100% !important;margin:0 !important;padding:0 !important;box-sizing:border-box !important;list-style:none !important}",
    "#payment>ul:first-child{display:flex !important;align-items:center !important;justify-content:space-between !important;gap:16px !important}",
    "#payment .guide{margin:12px 0 14px !important;padding:0 !important;text-align:center !important;line-height:1.8 !important;letter-spacing:0 !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;color:#ff2e93 !important}",
    "#payment>ul:last-child{display:flex !important;flex-direction:column !important;gap:14px !important}",
    /* 5. 상세 본문 안내 */
    "#detailViews{font-family:var(--tk-font-body) !important;color:#171321 !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#detailViews .btn_open,#detailViews .btn_open_btn,#detailViews .btn_close{display:none !important}",
    "#detailViews>ul.tcenter{margin:0 auto !important;padding:28px 16px 0 !important;text-align:center !important;word-spacing:.3em !important;font-family:var(--tk-font-body) !important;background:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important;color:#ff2e93 !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;line-height:1.5 !important;letter-spacing:var(--tk-ls-body) !important}",
    "#detailViews>ul.tcenter a{color:#ff2e93 !important}",
    "#detailViews>ul.caution{margin:14px auto 0 !important;padding:0 16px !important;text-align:center !important;background:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important;color:#171321 !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important}",
    "#detailViews>ul.caution a{color:#171321 !important}",
    "#detailViews>ul.caution.orange,#detailViews>ul.caution.orange a{color:#ff2e93 !important}",
    /* 6. 문의·후기 표 */
    "#cont_qna,#cont_after{font-family:var(--tk-font-body) !important;color:#171321 !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#cont_qna .s_title,#cont_after .s_title{color:#171321 !important;font-size:var(--tk-fs-title) !important;line-height:var(--tk-lh-title) !important;font-weight:800 !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important}",
    "#cont_qna .sBtn1{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;width:auto !important;height:42px !important;min-height:42px !important;max-height:42px !important;margin:20px 0 0 !important;padding:0 24px !important;float:right !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:1 !important;box-shadow:none !important;cursor:pointer !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important}",
    "#cont_qna .answer_per{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;height:42px !important;min-height:42px !important;max-height:42px !important;margin:20px 14px 0 0 !important;padding:0 20px !important;float:left !important;clear:both !important;background:#fff !important;color:var(--tk-body) !important;border:var(--tk-border) !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:38px !important;box-shadow:none !important;font-family:var(--tk-font-body) !important;letter-spacing:var(--tk-ls-display) !important;line-height:1 !important;white-space:nowrap !important}",
    "#cont_qna .answer_per font{color:#ff2e93 !important;line-height:1 !important;margin-left:4px !important}",
    "#cont_qna table,#cont_after table{background:#fff !important;border:var(--tk-border) !important;border-radius:18px !important;box-shadow:none !important;border-collapse:separate !important;border-spacing:0 !important;overflow:hidden !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important}",
    "#cont_qna .listTh,#cont_after .listTh,#cont_qna th,#cont_after th,#cont_qna thead tr,#cont_after thead tr{background:var(--tk-dark) !important;background-color:#171321 !important;color:#fff !important;border-color:rgba(255,255,255,.14) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:1.2 !important;padding:0 8px !important;height:44px !important;letter-spacing:var(--tk-ls-body) !important;vertical-align:middle !important;text-align:center !important;height:auto !important}",
    "#cont_qna th.tleft,#cont_after th.tleft{text-align:left !important;padding-left:13px !important}",
    "#cont_qna th *,#cont_after th *{color:#fff !important;background:transparent !important}",
    "#cont_qna td,#cont_after td{background:#fff !important;color:#171321 !important;border-color:#eee6f2 !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-body) !important;line-height:1.4 !important;padding:14px 12px !important;letter-spacing:var(--tk-ls-body) !important;vertical-align:middle !important;height:auto !important}",
    "#cont_qna td.qcontent{padding:14px 16px !important;text-align:left !important}",
    "#cont_qna td.qcontent dl,#cont_qna td.qcontent ol,#cont_qna td.qcontent div{margin:0 !important;padding:0 !important;line-height:var(--tk-lh-body) !important}",
    "#cont_qna td.qcontent .name{color:var(--tk-sub) !important;font-size:var(--tk-fs-small) !important}",
    "#cont_qna td.qcontent .title{margin-top:2px !important}",
    "#cont_qna td.qcontent .date{float:right !important;color:var(--tk-sub) !important;font-size:var(--tk-fs-small) !important}",
    "#cont_qna .line_bottom{margin:0 !important;padding:0 !important;border:none !important;border-bottom:2px dashed #e6dfe8 !important;height:0 !important}",
    "#cont_qna tr:last-child .line_bottom{border-bottom:0 !important}",
    "#cont_after td[colspan='6'][style*=background]{background:transparent !important;border-top:2px dashed #e6dfe8 !important;padding:0 !important;height:1px !important;line-height:0 !important;font-size:0 !important}",
    "#cont_after tr:last-child td[colspan='6'][style*=background]{border-top:0 !important}",
    "#cont_qna tr:has(>.line_bottom) td,#cont_after tr:has(>td[colspan='6'][style*=background]) td{background:transparent !important;padding:0 !important;height:1px !important;line-height:0 !important;font-size:0 !important}",
    "#cont_after td .starBg{margin:-2px 0 0 13px !important;vertical-align:middle !important}",
    "#cont_qna tr:hover td:not(:has(>.line_bottom)),#cont_after tr:hover td:not([colspan='6']){background:#fff7fa !important}",
    "#cont_qna .noticeIcon_o{color:#ff2e93 !important;font-family:var(--tk-font-body) !important;font-weight:700 !important;margin-top:12px !important;font-size:var(--tk-fs-body) !important}",
    "#cont_after .right.gray,#cont_after .right.gray font{color:var(--tk-sub) !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-small) !important}",
    "#cont_qna a,#cont_after a{color:#ff2e93 !important}",
    "#paging2,#paging3{display:flex !important;flex-wrap:wrap !important;align-items:center !important;justify-content:center !important;gap:0 !important;text-align:center !important;margin:16px 0 0 !important;font-family:var(--tk-font-body) !important}",
    "#paging2 ul,#paging3 ul,#paging2 li,#paging3 li,#paging2 span:has(>a),#paging3 span:has(>a),#paging2 b:has(>a),#paging3 b:has(>a){display:contents !important;margin:0 !important;padding:0 !important;border:none !important;background:none !important;box-shadow:none !important;list-style:none !important}",
    "#paging2 span:empty,#paging3 span:empty{display:none !important}",
    "#paging2 a,#paging3 a,#paging2 b:not(:has(a)),#paging3 b:not(:has(a)),#paging2 span.on:not(:has(a)),#paging3 span.on:not(:has(a)),#paging2 li.on>span:not(:has(a)),#paging3 li.on>span:not(:has(a)),#paging2 li>span:has(>img),#paging3 li>span:has(>img),#paging2>span:has(>img),#paging3>span:has(>img){display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;width:auto !important;height:36px !important;min-width:36px !important;min-height:36px !important;padding:0 10px !important;margin:0 3px !important;flex:none !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:1 !important;vertical-align:middle !important;cursor:pointer !important;background:#fff !important;color:#171321 !important;border:var(--tk-border) !important;border-radius:999px !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;line-height:1 !important;text-decoration:none !important;box-shadow:none !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important}",
    "#paging2 a span,#paging3 a span,#paging2 a b,#paging3 a b,#paging2 a span.on,#paging3 a span.on{display:inline !important;width:auto !important;height:auto !important;min-width:0 !important;min-height:0 !important;padding:0 !important;margin:0 !important;border:none !important;border-radius:0 !important;background:none !important;box-shadow:none !important;color:inherit !important;font:inherit !important}",
    "#paging2 a.on,#paging3 a.on,#paging2 li.on a,#paging3 li.on a,#paging2 li.on a:hover,#paging3 li.on a:hover,#paging2 b:not(:has(a)),#paging3 b:not(:has(a)),#paging2 span.on:not(:has(a)),#paging3 span.on:not(:has(a)),#paging2 li.on>span:not(:has(a)),#paging3 li.on>span:not(:has(a)),#paging2 li.on>b,#paging3 li.on>b{background:var(--tk-grad) !important;background-color:#ff2e93 !important;color:#fff !important;border-color:transparent !important;border-radius:var(--tk-pill) !important}",
    "#paging2 a i,#paging3 a i,#paging2 a font,#paging3 a font{color:inherit !important}",
    "#paging2 img,#paging3 img{filter:brightness(0) !important;opacity:.65 !important}",
    "#paging2 a:not(.on):hover,#paging3 a:not(.on):hover{background:#fff0f4 !important;color:#ff2e93 !important}",
    "#paging2 a img,#paging3 a img{display:block !important;max-width:14px !important;max-height:14px !important;width:auto !important;height:auto !important;filter:brightness(0) !important;opacity:.6 !important}",
    "#detailViews>ul.tcenter.fsize12{padding-top:20px !important;margin-top:6px !important}",
    "#paging2 .pn_page,#paging3 .pn_page{color:#171321 !important;font-size:20px !important;vertical-align:middle !important;cursor:pointer !important;background:none !important;border:none !important;box-shadow:none !important}",
    "#paging2 .pn_page_none,#paging3 .pn_page_none{color:#d8c9d6 !important;font-size:20px !important;vertical-align:middle !important;background:none !important;border:none !important;box-shadow:none !important}",
    "#paging2 .jum,#paging3 .jum{padding:0 !important}",
    "#paging2>span[style],#paging3>span[style]{color:var(--tk-sub) !important;font-weight:700 !important;vertical-align:middle !important}",
    "#pLightLayer.inBright_wide{background:#fff7fa !important;border:2px solid var(--tk-line) !important;border-bottom:0 !important;border-radius:22px 22px 0 0 !important;box-shadow:none !important;overflow:hidden !important}",
    "#boxLayer #boxTitle.boxTop{height:36px !important;background:var(--tk-dark) !important;color:#fff !important;line-height:31px !important;box-sizing:border-box !important;padding-right:4px !important;font-family:var(--tk-font-display) !important;font-size:16px !important;letter-spacing:0 !important}",
    "#boxLayer .boxBody{background:#fff7fa !important}",
    /* 7. 팝업 */
    ".confirm_box,#qna_alert .center_box{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius) !important;box-shadow:none !important;color:#171321 !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important;padding:20px !important;box-sizing:border-box !important}",
    ".confirm_box .btn1,#qna_alert .btn1{display:inline-flex !important;align-items:center !important;justify-content:center !important;min-height:44px !important;padding:10px 24px !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;box-shadow:none !important;cursor:pointer !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important}",
    ".confirm_box .btn4{display:inline-flex !important;align-items:center !important;justify-content:center !important;min-height:44px !important;padding:10px 24px !important;background:#fff !important;color:#171321 !important;border:var(--tk-border) !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;box-shadow:none !important;cursor:pointer !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important}",
    ":root{--tk-fs-title:24px;--tk-fs-head:16px;--tk-fs-body:13px;--tk-fs-small:12px;--tk-fs-price:22px;--tk-radius:16px;--tk-radius-sm:10px;--tk-ls-display:-.01em;--tk-ls-body:-.02em;--tk-lh-body:1.5}",
    "#topUtil .right>ul{left:calc(100% - 4px) !important;top:8px !important;z-index:5 !important}",
    "#goods_head .right a,#goods_head a[class*=btn],#goods_head [class*=btn]{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-height:34px !important;padding:0 14px !important;background:#fff !important;color:#171321 !important;border:var(--tk-border) !important;border-radius:var(--tk-pill) !important;font-family:var(--tk-font-display) !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;letter-spacing:var(--tk-ls-display) !important;line-height:1.2 !important;box-shadow:none !important;text-decoration:none !important;vertical-align:middle !important}",
    "#profile{padding:22px 0 0 !important;margin:0 0 14px !important;overflow:visible !important}",
    "#profile .round_face{width:72px !important;height:72px !important;border:2px solid #ff8fab !important}",
    "#profile>.nic_name{margin:14px 0 0 !important;font-size:18px !important;line-height:1.3 !important;letter-spacing:-.01em !important;text-align:center !important}",
    "#profile>.brief{margin:8px 0 0 !important;padding:0 24px !important;font-size:13px !important;line-height:1.85 !important;letter-spacing:-.02em !important;text-align:center !important;color:#5b5266 !important;word-break:keep-all !important}",
    "#profile>center,#profile center{margin:14px auto 0 !important;display:flex !important;justify-content:center !important;align-items:center !important;width:100% !important;overflow:visible !important}",
    "#receive_Y{height:32px !important;min-height:32px !important;margin:0 !important;padding:0 16px !important;font-size:13px !important;line-height:1.2 !important;letter-spacing:-.02em !important;overflow:visible !important;box-shadow:none !important;flex:none !important}",
    "#profile>.after,#profile .after{margin:8px 16px 0 !important;gap:6px !important;font-size:13px !important;justify-content:center !important}",
    "#profile>.after>div,#profile .after>div{height:32px !important;min-height:32px !important;padding:0 16px !important;font-size:13px !important;line-height:1.2 !important;letter-spacing:-.02em !important;overflow:visible !important}",
    "#profile .after b{min-width:20px !important;height:20px !important;padding:0 6px !important;font-size:12px !important;line-height:1 !important}",
    "#profile>.contact{margin:14px 16px 16px !important;padding:14px 16px !important;border-radius:12px !important;font-size:13px !important;line-height:1.7 !important;letter-spacing:-.02em !important;text-align:center !important}",
    "#profile .contact ul{font-size:13px !important;line-height:1.7 !important;letter-spacing:-.02em !important;text-align:center !important}",
    "#profile .contact>ul:first-child{margin-bottom:4px !important;font-size:13px !important}",
    "#goodsInfo,#goodsOrder{margin:0 0 14px !important}",
    "#goodsInfo .head,#goodsOrder .head{display:flex !important;align-items:center !important;justify-content:center !important;width:calc(100% - 16px) !important;height:40px !important;min-height:40px !important;line-height:1.2 !important;margin:8px 8px 0 !important;padding:0 14px !important;border-radius:10px !important;font-size:16px !important;letter-spacing:-.01em !important;text-align:center !important}",
    "#goodsInfo>ul.cf{padding:14px 20px 16px !important}",
    "#goodsInfo .left_right_dl{min-height:38px !important;font-size:13px !important;line-height:1.45 !important;gap:12px !important}",
    "#goodsInfo dl{font-size:13px !important;line-height:1.45 !important}",
    "#goodsOrder #optionDiv{gap:12px !important;padding:14px 20px 0 !important}",
    "#goodsOrder #optionDiv .goodsTitle_op{margin:0 0 5px 2px !important;font-size:13px !important;line-height:1.25 !important}",
    "#goodsOrder .opBox{min-height:38px !important;border-radius:10px !important;font-size:13px !important}",
    "#goodsOrder .opBox>div:first-of-type{min-height:34px !important;padding:5px 0 5px 12px !important}",
    "#goodsOrder .opBox>div:first-of-type>*{font-size:13px !important;line-height:1.35 !important;word-break:keep-all !important;overflow-wrap:normal !important}",
    "#goodsOrder .opBox>div:nth-child(2){width:32px !important;height:34px !important}",
    "#goodsOrder .opBox>div:nth-child(2) img{width:32px !important;height:34px !important}",
    "#goodsOrder .opBox>div:nth-child(2)::after{left:10px !important;top:11px !important;width:7px !important;height:7px !important}",
    "#goodsOrder .opBox:has(img[src*=select_up])>div:nth-child(2)::after{top:15px !important}",
    "#goodsOrder .opBox>div:nth-child(3){border-radius:10px !important;padding:4px 0 !important}",
    "#goodsOrder .opBox>div:nth-child(3)>div,#goodsOrder .opBox li{padding:8px 12px !important;font-size:13px !important;line-height:1.4 !important;word-break:keep-all !important;overflow-wrap:normal !important}",
    "#goodsOrder .opBox>div:nth-child(3)>div>*{font-size:13px !important;line-height:1.4 !important;word-break:keep-all !important;overflow-wrap:normal !important}",
    "#goodsOrder li.cf{grid-template-columns:minmax(0,1fr) auto !important;gap:8px !important;margin:14px 0 0 !important;padding:0 20px !important}",
    "#goodsOrder li.cf .goodsTitle_op{margin:6px 0 2px 2px !important}",
    "#goodsOrder input.add_price{width:100% !important;height:38px !important;min-height:38px !important;max-height:38px !important;padding:0 12px !important;font-size:13px !important}",
    "#goodsOrder .addBtn{height:38px !important;min-height:38px !important;max-height:38px !important;min-width:76px !important;padding:0 16px !important;font-size:13px !important}",
    "#goodsOrder .orderline{margin:14px 20px 0 !important}",
    "#goodsOrder #optionResult{padding:0 20px !important}",
    "#payment{padding:14px 20px 16px !important}",
    "#payment .totalTitle{font-size:13px !important}",
    "#payment .guide{margin:10px 0 12px !important;line-height:1.5 !important;font-size:12px !important}",
    "#payment>ul:last-child{gap:10px !important}",
    "#payment .btn_qna,#payment .btn_order{height:48px !important;min-height:48px !important;padding:0 14px !important;font-size:14px !important;line-height:1.25 !important;letter-spacing:-.01em !important;text-align:center !important}",
    "#wrapBody>.siteWidth{padding-top:44px !important;padding-bottom:44px !important}",
    "#cont_qna .blank,#cont_after .blank{height:14px !important}",
    "#cont_after .blank:first-of-type{height:28px !important}",
    "#detailViews>ul.tcenter{padding-top:24px !important}",
    "#footer{margin-top:0 !important}",
    "#cont_qna .listTh,#cont_after .listTh,#cont_qna th,#cont_after th{height:48px !important;min-height:48px !important;padding:12px 8px !important;line-height:1.2 !important;vertical-align:middle !important;text-align:center !important;font-size:13px !important;letter-spacing:-.02em !important;box-sizing:border-box !important}",
    "#cont_qna thead tr,#cont_after thead tr{height:48px !important}",
    "#cont_qna th.tleft,#cont_after th.tleft{text-align:left !important;padding-left:16px !important}",
    "#cont_qna td,#cont_after td{padding:12px 16px !important;font-size:13px !important;line-height:1.5 !important;vertical-align:middle !important;height:auto !important}",
    "#cont_after tbody tr{height:auto !important}",
    "#cont_after td:nth-child(1),#cont_after td:nth-child(4),#cont_after td:nth-child(5),#cont_after td:nth-child(6){text-align:center !important;padding-left:8px !important;padding-right:8px !important}",
    "#cont_after td:nth-child(2),#cont_after td:nth-child(3){text-align:left !important;padding-left:16px !important}",
    "#cont_after th:nth-child(4),#cont_after th:nth-child(5){text-align:center !important;padding-left:8px !important;padding-right:8px !important}",
    "#cont_after td .starBg{margin:0 !important}",
    "#cont_after td[colspan='6']{padding:0 !important;height:0 !important;line-height:0 !important;font-size:0 !important;background:transparent !important}",
    "#cont_after tr:has(>td[colspan='6']>div[style*='display: block']) td[colspan='6'],#cont_after tr:has(>td[colspan='6']>div[style*='display:block']) td[colspan='6']{height:auto !important;line-height:1.5 !important;font-size:13px !important;padding:12px 16px !important;background:#fff !important}",
    "#paging2 :is(a,b,strong,span,em):not(:has(a)),#paging3 :is(a,b,strong,span,em):not(:has(a)){display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-width:36px !important;height:36px !important;min-height:36px !important;padding:0 10px !important;margin:0 3px !important;border:2px solid var(--tk-line) !important;border-radius:var(--tk-pill) !important;background:#fff !important;color:#171321 !important;font-size:13px !important;font-weight:700 !important;line-height:1 !important;letter-spacing:0 !important;text-decoration:none !important;vertical-align:middle !important}",
    "#paging2 :is(b,strong,.on,[class*=on]):not(:has(a)),#paging3 :is(b,strong,.on,[class*=on]):not(:has(a)){background:var(--tk-grad) !important;background-color:#ff2e93 !important;color:#fff !important;border-color:transparent !important;border-radius:var(--tk-pill) !important}",
    "#paging2 a:hover,#paging3 a:hover{background:#fff0f4 !important;color:#ff2e93 !important;border-radius:var(--tk-pill) !important}",
    "#go_mobile{width:fit-content !important;max-width:calc(100% - 32px) !important;height:auto !important;margin:16px auto !important;padding:10px 20px !important;background:var(--tk-dark) !important;color:#fff !important;border:none !important;border-radius:var(--tk-pill) !important;font-family:var(--tk-font-display) !important;font-size:13px !important;font-weight:700 !important;line-height:1.25 !important;letter-spacing:-.01em !important;text-align:center !important;box-sizing:border-box !important;cursor:pointer !important}"
    ,
    /* 최종 정리: 인셋 20px 통일, 칩 카드 안 중앙, 페이지네이션 단일 테두리 */
    "#profile{overflow:hidden !important;width:100% !important;max-width:100% !important;margin:0 0 14px !important;box-sizing:border-box !important}",
    "#profile>center,#profile center{width:100% !important;padding:0 16px !important;box-sizing:border-box !important;display:flex !important;justify-content:center !important}",
    "#receive_Y,#profile .after>div{width:min(200px,calc(100% - 32px)) !important;min-width:0 !important;max-width:calc(100% - 32px) !important;height:36px !important;min-height:36px !important;max-height:36px !important;margin:0 auto !important;padding:0 16px !important;font-size:13px !important;line-height:1.2 !important;letter-spacing:-.02em !important;box-sizing:border-box !important;display:inline-flex !important;align-items:center !important;justify-content:center !important;flex:none !important;white-space:nowrap !important}",
    "#profile>.after,#profile .after{width:100% !important;max-width:100% !important;margin:8px 0 0 !important;padding:0 16px !important;box-sizing:border-box !important;display:flex !important;flex-direction:column !important;align-items:center !important;justify-content:center !important;gap:8px !important}",
    "#profile .after>div:last-child{display:none !important}",
    "#goodsInfo .head,#goodsOrder .head{width:calc(100% - 40px) !important;max-width:calc(100% - 40px) !important;margin:8px 20px 0 !important;box-sizing:border-box !important}",
    "#goodsOrder .opBox{width:100% !important;max-width:100% !important;min-height:40px !important;border-radius:10px !important;box-sizing:border-box !important}",
    "#goodsOrder input.add_price,#goodsOrder .addBtn{height:40px !important;min-height:40px !important;max-height:40px !important;border-radius:10px !important;box-sizing:border-box !important;font-size:13px !important;line-height:1.2 !important}",
    "#goodsOrder .addBtn{border:2px solid transparent !important;min-width:76px !important;padding:0 16px !important}",
    "#payment .btn_qna,#payment .btn_order{width:100% !important;height:48px !important;min-height:48px !important;max-height:48px !important;line-height:1.2 !important;box-sizing:border-box !important}",
    "#detailViews>ul.tcenter:not(.fsize12){margin-top:8px !important;padding:26px 16px 18px !important;border-top:2px dashed #e6dfe8 !important;word-spacing:.55em !important;line-height:1.7 !important}",
    "#detailViews>ul.caution:first-of-type{margin-top:20px !important}",
    "#cont_qna th,#cont_after th,#cont_qna thead tr,#cont_after thead tr{background:#171321 !important;background-image:none !important;border:none !important;box-shadow:none !important}",
    "#cont_qna th.listTh{display:flex !important;align-items:center !important;justify-content:space-between !important;gap:16px !important;padding:0 16px !important;text-align:left !important}",
    "#cont_qna th.listTh .tk-th-mid{flex:1 1 auto !important;text-align:center !important}",
    "#cont_after th:last-child,#cont_after td:last-child{width:0 !important;min-width:0 !important;max-width:0 !important;padding:0 !important;border:none !important;overflow:hidden !important}",
    "#cont_after td{padding:10px 16px !important}",
    "#cont_after tbody tr{height:auto !important;min-height:0 !important}",
    "#cont_after tr:has(>td[colspan='6']>div[style*='display: none']),#cont_after tr:has(>td[colspan='6']>div[style*='display:none']){display:none !important}",
    "#cont_after table{margin:0 !important}",
    "#paging2,#paging3{margin:14px 0 0 !important;gap:6px !important}",
    "#paging2 :is(a,b,strong,span,em,font) :is(a,b,strong,span,em,font),#paging3 :is(a,b,strong,span,em,font) :is(a,b,strong,span,em,font){border:none !important;background:none !important;box-shadow:none !important;padding:0 !important;margin:0 !important;min-width:0 !important;width:auto !important;height:auto !important;min-height:0 !important;border-radius:0 !important}",
    "#paging2>a,#paging3>a,#paging2>b,#paging3>b,#paging2>span,#paging3>span,#paging2>strong,#paging3>strong,#paging2>em,#paging3>em,#paging2 li>a,#paging3 li>a,#paging2 li>b,#paging3 li>b,#paging2 li>span,#paging3 li>span,#paging2 .pn_page,#paging3 .pn_page,#paging2 .pn_page_none,#paging3 .pn_page_none{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;width:auto !important;min-width:36px !important;height:36px !important;min-height:36px !important;max-height:36px !important;padding:0 10px !important;margin:0 !important;border:2px solid var(--tk-line) !important;border-radius:999px !important;background:#fff !important;color:#171321 !important;font-size:13px !important;font-weight:700 !important;line-height:1 !important;letter-spacing:0 !important;text-decoration:none !important;box-shadow:none !important;vertical-align:middle !important;flex:none !important}",
    "#paging2 .pn_page_none,#paging3 .pn_page_none{color:#cbb9c9 !important;background:#fdfbff !important}",
    "#paging2 :is(a.on,b,strong,.on),#paging3 :is(a.on,b,strong,.on){background:var(--tk-grad) !important;color:#fff !important;border-color:transparent !important}",
    "#go_mobile{margin:16px auto 28px !important}",
    "#footer{padding-bottom:20px !important}",
    "#gotoTop{bottom:84px !important;right:16px !important;z-index:50 !important}"
    ,
    /* 재검수 최종: 실제 DOM 기준 단일 요소만 스타일 */
    "#topUtil .siteWidth{position:relative !important;text-align:left !important}",
    "#logo{position:absolute !important;left:0 !important;top:10px !important;float:none !important;z-index:4 !important}",
    "#logo a{margin:0 !important}",
    "#logo img{width:44px !important;height:44px !important;max-width:44px !important;max-height:44px !important}",
    "#profile{padding:22px 16px 16px !important;box-sizing:border-box !important}",
    "#profile>center,#profile center,#profile>.after,#profile .after{width:100% !important;max-width:100% !important;padding:0 !important;margin-left:0 !important;margin-right:0 !important;box-sizing:border-box !important}",
    "#receive_Y,#profile .after>div{width:100% !important;min-width:0 !important;max-width:100% !important;height:36px !important;min-height:36px !important;max-height:36px !important;margin:0 !important;padding:0 16px !important;box-sizing:border-box !important;display:flex !important;align-items:center !important;justify-content:center !important;line-height:1 !important;vertical-align:middle !important}",
    "#profile>.contact{width:100% !important;max-width:100% !important;margin:14px 0 0 !important;box-sizing:border-box !important}",
    "#goods_head a,#goods_head button,#goods_head input,.subContent>.right a,.subContent>.right button{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-height:34px !important;padding:0 14px !important;background:#fff !important;color:#171321 !important;border:2px solid #e6dfe8 !important;border-radius:999px !important;font-size:12px !important;font-weight:700 !important;line-height:1.2 !important;text-decoration:none !important;box-shadow:none !important;vertical-align:middle !important}",
    "#goodsOrder .opBox>div:nth-child(2)::after{width:9px !important;height:9px !important;border-right:3px solid #171321 !important;border-bottom:3px solid #171321 !important;opacity:1 !important}",
    "#goodsOrder input.add_price{background:#fff !important;border:2px solid #e6dfe8 !important}",
    "#goodsOrder .addBtn{border:2px solid transparent !important}",
    "#payment .btn_qna font{margin-left:5px !important}",
    "#detailViews>ul.caution,#detailViews>ul.caution a,#detailViews>ul.caution.orange,#detailViews>ul.caution.orange a{color:#5b5266 !important}",
    "#detailViews>ul.caution i{color:#ff2e93 !important}",
    "#detailViews>ul.tcenter.fsize12{word-spacing:normal !important;letter-spacing:-.02em !important;color:#8a7f92 !important}",
    "#cont_qna th.listTh{display:table-cell !important;padding:0 16px !important}",
    "#cont_qna th.listTh .tk-th-row{display:flex !important;align-items:center !important;justify-content:space-between !important;gap:16px !important;width:100% !important}",
    "#cont_qna th.listTh .tk-th-mid{flex:1 1 auto !important;text-align:center !important}",
    "#cont_qna td.qcontent{display:grid !important;grid-template-columns:1fr auto 1fr !important;align-items:center !important;gap:16px !important}",
    "#cont_qna td.qcontent>div.left,#cont_qna td.qcontent .click_box{display:contents !important}",
    "#cont_qna td.qcontent .name{text-align:left !important;justify-self:start !important}",
    "#cont_qna td.qcontent .title{text-align:center !important;justify-self:center !important;margin:0 !important}",
    "#cont_qna td.qcontent .date{float:none !important;text-align:right !important;justify-self:end !important}",
    "#cont_qna .answer_per{float:right !important;clear:none !important;margin:20px 12px 0 0 !important}",
    "#cont_qna .sBtn1{float:right !important;margin:20px 0 0 !important}",
    "#cont_qna .blank{clear:both !important}",
    "#cont_qna th,#cont_after th,#cont_qna thead tr,#cont_after thead tr{background:#171321 !important;background-image:none !important;border:none !important;box-shadow:none !important}",
    "#footer{text-align:left !important}",
    "#footer #copyMenu,#footer #copyText{text-align:left !important}",
    "#footer #copyMenu li{display:inline-block !important;float:none !important;vertical-align:middle !important}",
    "#footer #copyText li{display:block !important;float:none !important;text-align:left !important}",
    "#footer #copyMenu a,#footer #copyMenu font{color:#5b5266 !important;font-size:11px !important;font-weight:700 !important;opacity:1 !important}",
    "#gotoTop{position:fixed !important;bottom:96px !important;right:20px !important;z-index:60 !important}",
    "#go_mobile{margin:16px auto 36px !important}",
    "#paging2,#paging3{font-size:0 !important;gap:6px !important}",
    "#paging2 .tk-hide,#paging3 .tk-hide{display:none !important}",
    "#paging2 *:not(.tk-page),#paging3 *:not(.tk-page){border:none !important;background:none !important;box-shadow:none !important}",
    "#paging2 .tk-page,#paging3 .tk-page{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;width:auto !important;min-width:36px !important;height:36px !important;min-height:36px !important;max-height:36px !important;padding:0 10px !important;margin:0 !important;border:2px solid #e6dfe8 !important;border-radius:999px !important;background:#fff !important;color:#171321 !important;font-size:13px !important;font-weight:700 !important;line-height:1 !important;letter-spacing:0 !important;text-decoration:none !important;box-shadow:none !important;flex:none !important;cursor:pointer !important}",
    "#paging2 .tk-page * ,#paging3 .tk-page *{display:inline !important;width:auto !important;height:auto !important;min-width:0 !important;min-height:0 !important;padding:0 !important;margin:0 !important;border:none !important;border-radius:0 !important;background:none !important;box-shadow:none !important;color:inherit !important;font:inherit !important}",
    "#paging2 .tk-page img,#paging3 .tk-page img{display:block !important;max-width:14px !important;max-height:14px !important;filter:brightness(0) !important;opacity:.75 !important}",
    "#paging2 .tk-current,#paging3 .tk-current{background:var(--tk-grad) !important;background-color:#ff2e93 !important;color:#fff !important;border-color:transparent !important}",
    "#paging2 .tk-arrow,#paging3 .tk-arrow{width:36px !important;min-width:36px !important;max-width:36px !important;padding:0 !important}",
    "#paging2 .tk-disabled,#paging3 .tk-disabled{color:#cbb9c9 !important;background:#fdfbff !important;cursor:default !important}",
    "#paging2 .tk-ellipsis,#paging3 .tk-ellipsis{border:none !important;background:none !important;min-width:20px !important;padding:0 !important;cursor:default !important;color:#8a7f92 !important}",
    "#paging2 .tk-page:not(.tk-current):not(.tk-disabled):hover,#paging3 .tk-page:not(.tk-current):not(.tk-disabled):hover{background:#fff0f4 !important;color:#ff2e93 !important}",
    /* 검수 수정: 칩/버튼/표/페이지네이션/푸터 */
    "#profile center{display:flex !important;flex-direction:column !important;align-items:stretch !important;gap:8px !important;width:100% !important;box-sizing:border-box !important}",
    "#profile .after{display:block !important;width:100% !important;margin:0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#receive_Y,#profile .after>div{flex:none !important;white-space:nowrap !important;word-break:keep-all !important;overflow:visible !important;text-overflow:clip !important}",
    "#receive_Y span,#profile .after>div span{white-space:nowrap !important;flex:none !important}",
    "#goods_head a,#goods_head button,#goods_head input,.subContent>.right a,.subContent>.right button{background-image:none !important;appearance:none !important;-webkit-appearance:none !important;box-shadow:none !important}",
    "#payment .btn_qna font{margin-left:4px !important}",
    "#cont_qna .s_title{display:inline-block !important;line-height:42px !important;vertical-align:middle !important;margin:0 !important}",
    "#cont_qna .noticeIcon_o{margin-top:14px !important}",
    "#cont_qna .sBtn1,#cont_qna .answer_per{float:right !important;height:42px !important;min-height:42px !important;max-height:42px !important;line-height:1 !important;vertical-align:middle !important;box-sizing:border-box !important}",
    "#cont_qna .sBtn1{margin:0 !important}",
    "#cont_qna .answer_per{margin:0 12px 0 0 !important;clear:none !important}",
    "#cont_qna table,#cont_after table{table-layout:fixed !important;width:100% !important}",
    "#cont_qna th.listTh{width:100% !important}",
    "#cont_qna td.qcontent{width:100% !important;box-sizing:border-box !important}",
    "#cont_after col:last-child{width:0 !important;display:none !important}",
    "#cont_after th:nth-child(6),#cont_after td:nth-child(6){display:none !important;width:0 !important;min-width:0 !important;max-width:0 !important;padding:0 !important;border:none !important}",
    "#paging2 *:not(.tk-page),#paging3 *:not(.tk-page){display:contents !important;border:none !important;background:none !important;box-shadow:none !important;padding:0 !important;margin:0 !important;min-width:0 !important;min-height:0 !important;width:auto !important;height:auto !important}",
    "#paging2 .tk-page,#paging3 .tk-page{overflow:visible !important}",
    "#paging2 .tk-page *:not(img),#paging3 .tk-page *:not(img){display:inline !important;width:auto !important;height:auto !important;min-width:0 !important;min-height:0 !important;max-width:none !important;max-height:none !important;padding:0 !important;margin:0 !important;border:none !important;border-radius:0 !important;background:none !important;box-shadow:none !important;color:inherit !important;font:inherit !important;vertical-align:middle !important}",
    "#paging2 .tk-page img,#paging3 .tk-page img{display:block !important;width:auto !important;height:auto !important;max-width:14px !important;max-height:14px !important;margin:0 auto !important}",
    "#paging2 .tk-page.tk-current,#paging3 .tk-page.tk-current{background:var(--tk-grad) !important;background-color:#ff2e93 !important;color:#fff !important;border-color:transparent !important}",
    "#paging2 .tk-page.tk-current *,#paging3 .tk-page.tk-current *{color:#fff !important}",
    "#paging2 .tk-page.tk-arrow,#paging3 .tk-page.tk-arrow{width:36px !important;min-width:36px !important;max-width:36px !important;padding:0 !important;font-size:16px !important;line-height:1 !important}",
    "#paging2 .tk-page.tk-disabled,#paging3 .tk-page.tk-disabled{background:#fdfbff !important;background-image:none !important;color:#cbb9c9 !important;border-color:#e6dfe8 !important;cursor:default !important}",
    "#paging2 .tk-page.tk-disabled *,#paging3 .tk-page.tk-disabled *{color:#cbb9c9 !important}",
    "#paging2 .tk-hide,#paging3 .tk-hide{display:none !important}",
    "#footer #copyArea{text-align:left !important}",
    "#footer #copyMenu{position:relative !important;text-align:left !important}",
    "#footer #copyMenu>div{float:right !important;padding-right:0 !important;margin:0 !important;text-align:right !important}",
    "#footer #copyMenu>div a,#footer #copyMenu>div font{font-size:12px !important;color:#171321 !important;font-weight:700 !important;opacity:1 !important;letter-spacing:0 !important}",
    "#footer .copyr{text-align:left !important}",
    "#go_mobile{margin-left:0 !important;margin-right:auto !important;text-align:center !important}",
    "/* 가격 옵션 여유 레이아웃: 그림자 없음 */",
    "#goodsOrder{box-shadow:none !important;padding:0 0 28px !important;margin:0 0 18px !important}",
    "#goodsOrder .head{width:calc(100% - 24px) !important;max-width:calc(100% - 24px) !important;height:52px !important;min-height:52px !important;margin:12px 12px 0 !important;padding:0 18px !important;border-radius:14px !important;box-shadow:none !important;line-height:1.2 !important}",
    "#goodsOrder #optionDiv{gap:30px !important;padding:34px 28px 0 !important}",
    "#goodsOrder #optionDiv .clearfix{gap:0 !important}",
    "#goodsOrder #optionDiv .goodsTitle_op,#goodsOrder li.cf .goodsTitle_op{margin:0 0 10px 2px !important;font-size:14px !important;line-height:1.3 !important}",
    "#goodsOrder .opBox{min-height:52px !important;border-radius:14px !important;box-shadow:none !important;font-size:14px !important}",
    "#goodsOrder .opBox>div:first-of-type{min-height:48px !important;padding:8px 0 8px 18px !important}",
    "#goodsOrder .opBox>div:first-of-type>*{font-size:14px !important;line-height:1.4 !important}",
    "#goodsOrder .opBox>div:nth-child(2){width:44px !important;height:48px !important}",
    "#goodsOrder .opBox>div:nth-child(2) img{width:44px !important;height:48px !important}",
    "#goodsOrder .opBox>div:nth-child(2)::after{left:16px !important;top:17px !important;width:9px !important;height:9px !important}",
    "#goodsOrder .opBox:has(img[src*=select_up])>div:nth-child(2)::after{top:22px !important}",
    "#goodsOrder .opBox>div:nth-child(3){border-radius:14px !important;padding:6px 0 !important;box-shadow:none !important}",
    "#goodsOrder .opBox>div:nth-child(3)>div,#goodsOrder .opBox li{padding:12px 18px !important;font-size:14px !important;line-height:1.45 !important}",
    "#goodsOrder .opBox>div:nth-child(3)>div>*{font-size:14px !important;line-height:1.45 !important}",
    "#goodsOrder li.cf{gap:12px !important;margin:30px 0 0 !important;padding:0 28px !important}",
    "#goodsOrder input.add_price{height:48px !important;min-height:48px !important;max-height:48px !important;padding:0 16px !important;border-radius:14px !important;font-size:14px !important;box-shadow:none !important}",
    "#goodsOrder .addBtn{height:48px !important;min-height:48px !important;max-height:48px !important;min-width:84px !important;padding:0 22px !important;border-radius:999px !important;font-size:14px !important;box-shadow:none !important}",
    "#goodsOrder .orderline{margin:32px 28px 0 !important}",
    "#goodsOrder #optionResult{padding:0 28px !important}",
    "#payment{padding:28px 28px 0 !important}",
    "#payment>ul:first-child{gap:20px !important;padding:6px 2px 0 !important}",
    "#payment .totalTitle{font-size:15px !important;line-height:1.3 !important}",
    "#payment .guide{margin:24px 0 22px !important;line-height:1.6 !important;font-size:13px !important}",
    "#payment>ul:last-child{gap:16px !important}",
    "#payment .btn_qna,#payment .btn_order{height:64px !important;min-height:64px !important;max-height:64px !important;padding:0 20px !important;border-radius:999px !important;font-size:15px !important;line-height:1.25 !important;box-shadow:none !important}",
    "/* 프로필·상세 여유 레이아웃 + 검수 수정: 그림자 없음 */",
    "#profile{box-shadow:none !important;padding:34px 28px 28px !important;margin:0 0 18px !important;overflow:visible !important}",
    "#profile .round_face{width:88px !important;height:88px !important}",
    "#profile>.nic_name{margin:20px 0 0 !important;font-size:20px !important;line-height:1.35 !important}",
    "#profile>.brief{margin:12px 0 0 !important;padding:0 6px !important;font-size:14px !important;line-height:1.9 !important}",
    "#profile>center,#profile center{margin:24px 0 0 !important;gap:12px !important;width:100% !important}",
    "#profile>.after,#profile .after{display:flex !important;flex-direction:column !important;align-items:stretch !important;gap:12px !important;width:100% !important;margin:12px 0 0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#receive_Y,#profile .after>div{width:100% !important;min-width:max-content !important;max-width:100% !important;height:44px !important;min-height:44px !important;max-height:44px !important;padding:0 20px !important;font-size:14px !important;line-height:1 !important;white-space:nowrap !important;word-break:keep-all !important;overflow:visible !important;writing-mode:horizontal-tb !important;flex-direction:row !important;box-shadow:none !important}",
    "#receive_Y *,#profile .after>div *{white-space:nowrap !important;word-break:keep-all !important;writing-mode:horizontal-tb !important;flex:none !important}",
    "#profile>.contact{margin:24px 0 0 !important;padding:20px 18px !important;border-radius:14px !important;font-size:14px !important;line-height:1.8 !important;box-shadow:none !important}",
    "#profile .contact ul{font-size:14px !important;line-height:1.8 !important}",
    "#goodsInfo{box-shadow:none !important;padding:0 0 10px !important;margin:0 0 18px !important}",
    "#goodsInfo .head{width:calc(100% - 24px) !important;max-width:calc(100% - 24px) !important;height:52px !important;min-height:52px !important;margin:12px 12px 0 !important;padding:0 18px !important;border-radius:14px !important;box-shadow:none !important;line-height:1.2 !important}",
    "#goodsInfo>ul.cf{padding:26px 28px 28px !important}",
    "#goodsInfo .left_right_dl{min-height:54px !important;padding:6px 2px !important;gap:18px !important;font-size:14px !important;line-height:1.55 !important}",
    "#goodsInfo dl{font-size:14px !important;line-height:1.55 !important}",
    "#cont_qna th.listTh{height:48px !important;padding:0 18px !important;vertical-align:middle !important}",
    "#cont_qna th.listTh .tk-th-row{display:grid !important;grid-template-columns:minmax(110px,1fr) minmax(0,2fr) minmax(90px,1fr) !important;align-items:center !important;gap:16px !important;width:100% !important;height:48px !important}",
    "#cont_qna th.listTh .tk-th-row>span:first-child{text-align:left !important}",
    "#cont_qna th.listTh .tk-th-mid{text-align:center !important}",
    "#cont_qna th.listTh .tk-th-row>span:last-child{text-align:right !important}",
    "#cont_qna td.qcontent{display:grid !important;grid-template-columns:minmax(110px,1fr) minmax(0,2fr) minmax(90px,1fr) !important;align-items:center !important;gap:16px !important;padding:11px 18px !important;min-height:0 !important;height:auto !important;line-height:1.4 !important}",
    "#cont_qna td.qcontent .name,#cont_qna td.qcontent .title,#cont_qna td.qcontent .date{margin:0 !important;padding:0 !important;line-height:1.4 !important;min-width:0 !important}",
    "#cont_qna tbody tr{height:auto !important;min-height:0 !important}",
    "#cont_qna td{padding-top:11px !important;padding-bottom:11px !important}",
    "#paging2 *:not(.tk-page),#paging3 *:not(.tk-page){display:contents !important;background:none !important;background-image:none !important;border:none !important;box-shadow:none !important}",
    "#paging2 .tk-page::before,#paging2 .tk-page::after,#paging3 .tk-page::before,#paging3 .tk-page::after{content:none !important;display:none !important}",
    "#paging2 .tk-page:not(.tk-current),#paging3 .tk-page:not(.tk-current){background:#fff !important;background-image:none !important}",
    "#footer #copyText{height:auto !important;line-height:1.75 !important}",
    "#footer #copyText li{display:flex !important;flex-wrap:wrap !important;align-items:center !important;gap:2px 10px !important;height:auto !important;min-height:0 !important;margin:0 0 4px !important;padding:0 !important;line-height:1.75 !important;float:none !important;clear:both !important;position:static !important}",
    "#footer #copyText li>div,#footer #copyText .left{float:none !important;position:static !important;height:auto !important;margin:0 !important;padding:0 !important;line-height:1.75 !important}",
    "#footer #copyMenu{height:auto !important;line-height:1.7 !important;margin-bottom:12px !important}",
    "#footer .copyr{margin-top:10px !important;line-height:1.7 !important}",
    "/* 드롭다운 모서리 삐져나옴 방지: 내부 div 원본 테두리 제거 */",
    "#goodsOrder .opBox{overflow:visible !important;background-clip:padding-box !important}",
    "#goodsOrder .opBox>div:first-of-type,#goodsOrder .opBox>div:nth-child(2){border:none !important;outline:none !important;box-shadow:none !important;background:transparent !important;background-image:none !important;margin:0 !important;box-sizing:border-box !important}",
    "#goodsOrder .opBox>div:first-of-type{border-radius:12px 0 0 12px !important;overflow:hidden !important}",
    "#goodsOrder .opBox>div:nth-child(2){border-radius:0 12px 12px 0 !important;overflow:hidden !important}",
    "#goodsOrder .opBox>div:first-of-type *,#goodsOrder .opBox>div:nth-child(2) *{border:none !important;outline:none !important;box-shadow:none !important;background:transparent !important;background-image:none !important}",
    "#goodsOrder .opBox>div:nth-child(3){left:-2px !important;right:-2px !important;overflow:hidden !important;background-clip:padding-box !important}",
    "#goodsOrder .opBox>div:nth-child(3)>div,#goodsOrder .opBox li{border:none !important;outline:none !important;box-shadow:none !important;margin:0 !important;box-sizing:border-box !important}",
    "/* 검수 수정 2 */",
    "#cont_qna th.listTh .tk-th-row,#cont_qna td.qcontent{grid-template-columns:150px minmax(0,1fr) 110px !important;gap:18px !important}",
    "#cont_qna td.qcontent .name,#cont_qna td.qcontent .title,#cont_qna td.qcontent .date{white-space:nowrap !important;word-break:keep-all !important;overflow:visible !important;writing-mode:horizontal-tb !important}",
    "#cont_qna td.qcontent .title a,#cont_qna td.qcontent .title dl{white-space:nowrap !important;word-break:keep-all !important}",
    "#cont_qna tbody tr,#cont_qna td.qcontent{height:auto !important;min-height:0 !important;max-height:none !important}",
    "#cont_qna td.qcontent{padding:10px 18px !important;line-height:1.4 !important}",
    "#footer,#footer #copyArea,#footer #copyText{height:auto !important;min-height:0 !important;max-height:none !important;position:static !important;overflow:visible !important}",
    "#footer #copyText li{display:block !important;height:auto !important;min-height:0 !important;line-height:1.8 !important;margin:0 0 6px !important;padding:0 !important;float:none !important;clear:both !important;position:static !important;overflow:visible !important}",
    "#footer #copyText li>div,#footer #copyText .left{display:inline-block !important;float:none !important;position:static !important;height:auto !important;line-height:1.8 !important;vertical-align:top !important}",
    "#goodsOrder input.add_price{font-size:12.5px !important;letter-spacing:-.03em !important;padding:0 12px !important;text-overflow:clip !important}",
    "#goodsOrder input.add_price::placeholder{font-size:12.5px !important;letter-spacing:-.03em !important;opacity:.75 !important}",
    "#goodsOrder{padding-bottom:42px !important}",
    "#payment{padding-bottom:6px !important}",
    "#paging2 .tk-page.tk-arrow img,#paging3 .tk-page.tk-arrow img{display:none !important}",
    "#paging2 .tk-page.tk-arrow::after,#paging3 .tk-page.tk-arrow::after{display:block !important;font-size:20px !important;line-height:1 !important;color:inherit !important;font-weight:700 !important}",
    "#paging2 .tk-page.tk-arrow[data-tk-dir='prev']::after,#paging3 .tk-page.tk-arrow[data-tk-dir='prev']::after{content:'‹' !important}",
    "#paging2 .tk-page.tk-arrow[data-tk-dir='next']::after,#paging3 .tk-page.tk-arrow[data-tk-dir='next']::after{content:'›' !important}",
    "#cont_after table{width:100% !important;max-width:100% !important;overflow:visible !important;border-collapse:separate !important;border-spacing:0 !important}",
    "#cont_after thead tr{background:#171321 !important}",
    "#cont_after th:nth-child(6){display:table-cell !important;width:20px !important;min-width:20px !important;max-width:20px !important;padding:0 !important;background:#171321 !important;border:none !important}",
    "#cont_after td:nth-child(6){display:table-cell !important;width:20px !important;min-width:20px !important;max-width:20px !important;padding:0 !important;border:none !important}",
    "#cont_after col:last-child{display:table-column !important;width:20px !important}"
    ,
    "/* 가격 드롭다운 호버 분리: 컨테이너/부모 점등 금지, 항목 하나만 점등 */",
    "#goodsOrder .opBox{user-select:none !important;-webkit-user-select:none !important;background:#fff !important}",
    "#goodsOrder .opBox:hover,#goodsOrder .opBox:has(img[src*=select_up]){background:#fff !important;border-color:#ff8fab !important}",
    "#goodsOrder .opBox::selection,#goodsOrder .opBox *::selection{background:transparent !important;color:inherit !important}",
    "#goodsOrder .opBox>div:first-of-type,#goodsOrder .opBox>div:first-of-type:hover,#goodsOrder .opBox>div:nth-child(2),#goodsOrder .opBox>div:nth-child(2):hover{background:transparent !important;color:#171321 !important}",
    "#goodsOrder .opBox>div:first-of-type *,#goodsOrder .opBox>div:first-of-type *:hover,#goodsOrder .opBox>div:nth-child(2) *,#goodsOrder .opBox>div:nth-child(2) *:hover{background:transparent !important;color:#171321 !important}",
    "#goodsOrder .opBox>div:nth-child(3),#goodsOrder .opBox>div:nth-child(3):hover{background:#fff !important;color:#171321 !important;padding:0 !important}",
    "#goodsOrder .opBox>div:nth-child(3)>div,#goodsOrder .opBox>div:nth-child(3) li{background:#fff !important;color:#171321 !important}",
    "#goodsOrder .opBox>div:nth-child(3)>div:hover,#goodsOrder .opBox>div:nth-child(3) li:hover{background:#fff0f4 !important;color:#171321 !important}",
    "#goodsOrder .opBox>div:nth-child(3)>div *,#goodsOrder .opBox>div:nth-child(3)>div *:hover,#goodsOrder .opBox>div:nth-child(3) li *,#goodsOrder .opBox>div:nth-child(3) li *:hover{background:transparent !important;color:inherit !important}"
    ,
    "/* 검수 수정 3 + 프로필 폰트 명시 */",
    "#profile>.brief,#profile .after>div,#profile>.contact,#profile .contact ul,#profile .contact a{font-family:var(--tk-font-body) !important}",
    "#receive_Y,#receive_Y *,#profile .contact>ul:first-child,#profile .contact>ul:first-child *{font-family:var(--tk-font-display) !important}",
    "#cont_qna table{width:100% !important;max-width:100% !important;table-layout:auto !important;box-sizing:border-box !important}",
    "#cont_qna th.listTh,#cont_qna td.qcontent{width:100% !important;max-width:100% !important;box-sizing:border-box !important}",
    "#cont_qna td.qcontent{display:flex !important;align-items:center !important;gap:18px !important}",
    "#cont_qna td.qcontent>div.left,#cont_qna td.qcontent .click_box{display:contents !important}",
    "#cont_qna td.qcontent .name{flex:0 0 150px !important;width:150px !important;min-width:150px !important;text-align:left !important;white-space:nowrap !important;word-break:keep-all !important;writing-mode:horizontal-tb !important}",
    "#cont_qna td.qcontent .title{flex:1 1 auto !important;min-width:0 !important;text-align:center !important;white-space:nowrap !important;word-break:keep-all !important;writing-mode:horizontal-tb !important;overflow:visible !important}",
    "#cont_qna td.qcontent .title a{display:inline-block !important;white-space:nowrap !important;word-break:keep-all !important;writing-mode:horizontal-tb !important}",
    "#cont_qna td.qcontent .date{flex:0 0 110px !important;width:110px !important;min-width:110px !important;text-align:right !important;white-space:nowrap !important}",
    "#cont_after table{width:100% !important;max-width:100% !important;box-sizing:border-box !important;table-layout:fixed !important}",
    "#cont_after thead,#cont_after thead tr,#cont_after th{background:#171321 !important;background-image:none !important}",
    "#cont_after th:last-child{display:table-cell !important;width:20px !important;min-width:20px !important;max-width:20px !important;padding:0 !important;background:#171321 !important;border:none !important}",
    "#cont_after col:last-child{display:table-column !important;width:20px !important}",
    "#paging2 .tk-arrow-char,#paging3 .tk-arrow-char{display:inline-block !important;font-size:20px !important;line-height:1 !important;font-weight:700 !important;color:inherit !important;background:none !important;border:none !important;padding:0 !important;margin:0 !important}",
    "#paging2 .tk-page.tk-arrow::after,#paging3 .tk-page.tk-arrow::after{content:none !important;display:none !important}",
    "#goodsOrder li.cf{gap:8px !important}",
    "#goodsOrder input.add_price{font-size:11.5px !important;letter-spacing:-.04em !important;padding:0 10px !important}",
    "#goodsOrder input.add_price::placeholder{font-size:11.5px !important;letter-spacing:-.04em !important}",
    "#goodsOrder .addBtn{min-width:72px !important;padding:0 14px !important}"
    ,
    "/* 프로필 폰트/접수중 강제 표시 */",
    "#profile>center,#profile center{display:flex !important;flex-direction:column !important;align-items:stretch !important;visibility:visible !important;opacity:1 !important;width:100% !important;box-sizing:border-box !important}",
    "#receive_Y{display:flex !important;visibility:visible !important;opacity:1 !important;position:static !important;z-index:1 !important;width:100% !important;max-width:100% !important;height:44px !important;min-height:44px !important;margin:0 !important;padding:0 20px !important;align-items:center !important;justify-content:center !important;background:linear-gradient(90deg,#ff7a59,#ff2e93) !important;background-color:#ff2e93 !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:999px !important;font-family:'Cafe24 Ssurround','Pretendard Variable',Pretendard,sans-serif !important;font-size:14px !important;font-weight:700 !important;line-height:1 !important;white-space:nowrap !important;box-sizing:border-box !important;overflow:visible !important}",
    "#profile>.brief,#profile .after>div,#profile>.contact,#profile .contact ul,#profile .contact a{font-family:'Pretendard Variable',Pretendard,-apple-system,'Apple SD Gothic Neo','Noto Sans KR',sans-serif !important}",
    "#profile .contact>ul:first-child,#profile .contact>ul:first-child *{font-family:'Cafe24 Ssurround','Pretendard Variable',Pretendard,sans-serif !important}"
    ,
    "/* 프로필 톡피 비율: 그림자 없음, 패널티 숨김 유지 */",
    "#profile{padding:36px 28px 30px !important;align-items:center !important}",
    "#profile .round_face{width:112px !important;height:112px !important;border:2px solid #ff8fab !important;box-shadow:none !important}",
    "#profile>.nic_name{margin:22px 0 0 !important;font-size:22px !important;line-height:1.35 !important;font-family:'Cafe24 Ssurround','Pretendard Variable',Pretendard,sans-serif !important}",
    "#profile>.brief{margin:14px 0 0 !important;padding:0 4px !important;font-size:14px !important;line-height:1.85 !important}",
    "#profile>center,#profile center{margin:26px 0 0 !important;display:flex !important;flex-direction:column !important;align-items:center !important;width:100% !important}",
    "#receive_Y{width:auto !important;min-width:128px !important;max-width:100% !important;height:38px !important;min-height:38px !important;padding:0 22px !important;font-size:14px !important;align-self:center !important}",
    "#profile>.after,#profile .after{display:flex !important;flex-direction:row !important;align-items:stretch !important;justify-content:center !important;gap:10px !important;width:100% !important;margin:14px 0 0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#profile .after>div{flex:1 1 0 !important;width:auto !important;min-width:0 !important;max-width:none !important;height:42px !important;min-height:42px !important;padding:0 12px !important;font-size:13px !important;display:flex !important;align-items:center !important;justify-content:center !important;white-space:nowrap !important;box-shadow:none !important}",
    "#profile .after>div:last-child{display:none !important}",
    "#profile .after>div.tk-cash-wrap{flex:1 1 100% !important;background:transparent !important;border:none !important;padding:0 !important;height:auto !important;min-height:0 !important;display:flex !important;gap:10px !important}",
    "#profile .tk-cash-chip{flex:1 1 0 !important;display:inline-flex !important;align-items:center !important;justify-content:center !important;height:42px !important;min-height:42px !important;padding:0 12px !important;background:#fff !important;border:2px solid #e6dfe8 !important;border-radius:999px !important;font-family:'Pretendard Variable',Pretendard,sans-serif !important;font-size:13px !important;font-weight:600 !important;color:#5b5266 !important;white-space:nowrap !important;box-sizing:border-box !important;box-shadow:none !important}",
    "#profile>.contact{margin:26px 0 0 !important;padding:22px 18px !important;border-radius:14px !important;width:100% !important;box-sizing:border-box !important;box-shadow:none !important}"
    ,
    "/* 주문 버튼 아래 가로 줄 제거 */",
    "#goodsOrder form,#goodsOrder .orderInp,#payment,#payment>ul,#payment>ul:last-child{border:none !important;border-top:none !important;border-bottom:none !important;background-image:none !important;box-shadow:none !important}",
    "#payment .btn_order{border:1.5px solid transparent !important;box-shadow:none !important}",
    "#payment .btn_order::before,#payment .btn_order::after{content:none !important;display:none !important}",
    "#goodsOrder hr{display:none !important}"
    ,
    "/* 문의·후기 톡피 느낌: 라운드 잘림 방지, 그림자 없음 */",
    "#cont_qna,#cont_after{overflow:visible !important}",
    "#cont_qna .s_title,#cont_after .s_title{font-family:'Cafe24 Ssurround','Pretendard Variable',Pretendard,sans-serif !important;font-size:30px !important;font-weight:700 !important;line-height:1.25 !important;letter-spacing:-.01em !important;color:#171321 !important;margin:0 0 6px !important}",
    "#cont_qna table,#cont_after table{border:2px solid #e6dfe8 !important;border-radius:18px !important;border-collapse:separate !important;border-spacing:0 !important;overflow:hidden !important;box-shadow:none !important;background:#fff !important}",
    "#cont_qna thead tr,#cont_after thead tr{height:52px !important;background:#171321 !important}",
    "#cont_qna th,#cont_after th{height:52px !important;min-height:52px !important;padding:0 18px !important;background:#171321 !important;color:#fff !important;font-family:'Pretendard Variable',Pretendard,sans-serif !important;font-size:14px !important;font-weight:700 !important;vertical-align:middle !important;border:none !important;box-shadow:none !important}",
    "#cont_qna thead th:first-child,#cont_after thead th:first-child{border-top-left-radius:16px !important}",
    "#cont_qna thead th:last-child,#cont_after thead th:last-child{border-top-right-radius:16px !important}",
    "#cont_qna tbody tr:last-child td:first-child,#cont_after tbody tr:last-of-type td:first-child{border-bottom-left-radius:16px !important}",
    "#cont_qna tbody tr:last-child td:last-child,#cont_after tbody tr:last-of-type td:last-child{border-bottom-right-radius:16px !important}",
    "#cont_qna td,#cont_after td{padding-top:16px !important;padding-bottom:16px !important;box-shadow:none !important}",
    "#cont_qna td.qcontent{padding:16px 18px !important}",
    "#paging2,#paging3{margin:22px 0 0 !important;gap:8px !important}",
    "#paging2 .tk-page,#paging3 .tk-page{width:40px !important;min-width:40px !important;max-width:40px !important;height:40px !important;min-height:40px !important;max-height:40px !important;padding:0 !important;border-radius:50% !important;box-shadow:none !important}",
    "#paging2 .tk-ellipsis,#paging3 .tk-ellipsis{width:24px !important;min-width:24px !important;max-width:24px !important;border:none !important;background:none !important}"
    ,
    "/* 문의 표 행 전체 호버/날짜 정렬 */",
    "#cont_qna td.qcontent{display:flex !important;flex-wrap:nowrap !important;align-items:center !important;width:100% !important;box-sizing:border-box !important}",
    "#cont_qna td.qcontent>div.left,#cont_qna td.qcontent .click_box{display:contents !important}",
    "#cont_qna td.qcontent .name{flex:0 0 150px !important;align-self:center !important}",
    "#cont_qna td.qcontent .title{flex:1 1 auto !important;min-width:0 !important;align-self:center !important}",
    "#cont_qna td.qcontent .date{flex:0 0 110px !important;width:110px !important;margin-left:auto !important;align-self:center !important;text-align:right !important;float:none !important;position:static !important}",
    "#cont_qna tbody tr:hover td.qcontent,#cont_qna tbody tr:hover td.qcontent *{background:#fff0f4 !important}",
    "#cont_qna tbody tr:has(>.line_bottom):hover td,#cont_qna tbody tr:has(>.line_bottom):hover td *{background:transparent !important}"
    ,
    "/* 프로필 간격 축소 + 연락처 아이콘 복구 */",
    "#profile>center,#profile center{margin:14px 0 0 !important}",
    "#profile>.after,#profile .after{margin:8px 0 0 !important}",
    "#profile>.contact{margin:12px 0 0 !important}",
    "#profile .contact i,#profile .contact .fa{font-family:FontAwesome !important;font-style:normal !important;font-weight:normal !important;display:inline-block !important;visibility:visible !important;opacity:1 !important;color:#ff2e93 !important;margin-right:6px !important}"
    ,
    "/* 상품 헤더 베이스라인 정렬 */",
    "#goods_head>ul{display:flex !important;flex-wrap:wrap !important;align-items:baseline !important;gap:6px 16px !important;margin:0 !important;padding:0 !important}",
    "#goods_head .making,#goods_head .goods_num{display:inline-flex !important;align-items:baseline !important;margin:0 !important;padding:0 !important;line-height:1.3 !important;vertical-align:baseline !important;float:none !important}",
    "#goods_head .goods_num{margin-left:auto !important;text-align:right !important}",
    "#goods_head .goods_title{flex:1 1 100% !important;margin:6px 0 0 !important;line-height:1.25 !important}"
    ,
    "/* 프로필 블랙 테마 (챌린저 패키지 느낌) */",
    "#profile{background:linear-gradient(150deg,#171321,#2a1420) !important;background-color:#171321 !important;border:2px solid #171321 !important;color:#fff !important;box-shadow:none !important}",
    "#profile>.nic_name,#profile>.nic_name a{color:#fff !important}",
    "#profile>.brief{color:#d9d2e3 !important}",
    "#profile .round_face{border:2px solid #ff8fab !important;box-shadow:none !important}",
    "#profile .tk-cash-chip,#profile .after>div{background:rgba(255,255,255,.06) !important;border:2px solid rgba(255,255,255,.28) !important;color:#fff !important;box-shadow:none !important}",
    "#profile .after>div.tk-cash-wrap{background:transparent !important;border:none !important}",
    "#profile>.contact{background:rgba(255,46,147,.12) !important;border:2px solid rgba(255,143,171,.45) !important;color:#f3eaf6 !important;box-shadow:none !important}",
    "#profile .contact ul,#profile .contact a{color:#f3eaf6 !important}",
    "#profile .contact>ul:first-child{color:#ff8fab !important}",
    "#profile .icon_wish,#profile .icon_wish a,#profile .icon_wish img{background:transparent !important;background-color:transparent !important;border:none !important;box-shadow:none !important}",
    "#profile .icon_wish img{display:block !important;width:26px !important;height:26px !important;object-fit:contain !important;filter:none !important}"
    ,
    "/* 검수 대비 수정 */",
    "html body #profile .tk-cash-chip,html body #profile .after>div:not(.tk-cash-wrap){background:#2a2233 !important;background-color:#2a2233 !important;color:#fff !important;border:2px solid rgba(255,255,255,.35) !important}",
    "html body #profile .contact>ul:first-child i,html body #profile .contact>ul:first-child .fa{display:none !important}",
    "html body #profile .contact>ul:first-child::before{content:'!' !important;display:inline-flex !important;align-items:center !important;justify-content:center !important;width:18px !important;height:18px !important;margin-right:6px !important;border-radius:50% !important;background:#ff2e93 !important;color:#fff !important;font-family:'Pretendard Variable',Pretendard,sans-serif !important;font-size:12px !important;font-weight:800 !important;line-height:1 !important;vertical-align:-3px !important}",
    "html body #receive_Y::before{content:'' !important;width:9px !important;height:9px !important;border-radius:50% !important;background:#fff !important;border:2px solid rgba(255,255,255,.65) !important;box-sizing:border-box !important;flex:none !important}",

    "html body #cont_qna td.qcontent .name,html body #cont_qna td.qcontent .date{color:#4a4257 !important}",
    "html body #cont_qna tbody tr:hover td.qcontent,html body #cont_qna tbody tr:hover td.qcontent *{background:#ffe3ee !important;color:#171321 !important}",
    "html body #paging2,html body #paging3{display:flex !important;align-items:center !important;justify-content:center !important;gap:8px !important}",
    "html body #paging2 .tk-page.tk-arrow,html body #paging3 .tk-page.tk-arrow{color:#171321 !important;background:#fff !important;border:2px solid #d8cdd9 !important;visibility:visible !important;opacity:1 !important}",
    "html body #paging2 .tk-page.tk-arrow.tk-disabled,html body #paging3 .tk-page.tk-arrow.tk-disabled{color:#9a8fa5 !important;background:#f4eff5 !important}",
    "html body #paging2 .tk-arrow-char,html body #paging3 .tk-arrow-char{display:inline-block !important;visibility:visible !important;opacity:1 !important;font-size:22px !important;line-height:1 !important;font-weight:800 !important;color:inherit !important}",
    "html body #paging2 .tk-ellipsis,html body #paging3 .tk-ellipsis{display:inline-flex !important;align-items:center !important;justify-content:center !important;align-self:center !important;color:#6b5f73 !important}"
,
    "/* 상단바 프리즘 패턴: 연블루 기하 도형 타일 눕힌 버전 */",
    "html body #topUtil{background-color:#dbe7f3 !important;background-image:url(data:image/png;base64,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) !important;background-size:512px 64px !important;background-repeat:repeat-x !important;background-position:center top !important;border-bottom:2px solid #b9cfe8 !important;box-shadow:none !important;color:#171321 !important}",
    "html body #topUtil .menuTop,html body #topUtil .menuTop p,html body #topUtil .menuTop span{color:#171321 !important;background:transparent !important}",
    "html body #topUtil .menuTop:hover,html body #topUtil .menuTop:hover p{color:#ff2e93 !important;background:rgba(255,255,255,.5) !important;border-radius:999px !important}",
    "html body #logo img{filter:invert(1) !important}",
    "html body #topUtil #topbtn2{background:rgba(255,255,255,.6) !important;background-color:rgba(255,255,255,.6) !important;border:2px solid rgba(23,19,33,.6) !important;color:#171321 !important;box-shadow:none !important}",
    "html body #topUtil #topbtn2 p{color:#171321 !important;background:transparent !important}",
    "html body #topUtil #topbtn2:hover{background:#fff !important;background-color:#fff !important;color:#ff2e93 !important;border-color:#ff2e93 !important}",
    "html body #topUtil #topbtn2:hover p{color:#ff2e93 !important;background:transparent !important}",
    "/* 검수 수정 강화: 칩/연락처 아이콘/접수중 점 */",
    "html body #profile .tk-cash-chip,html body #profile .after>div:not(.tk-cash-wrap){background:#2a2233 !important;background-color:#2a2233 !important;background-image:none !important;color:#fff !important;border:2px solid rgba(255,255,255,.4) !important;box-shadow:none !important}",
    "html body #profile .contact>ul:first-child{display:flex !important;align-items:center !important;color:#ff8fab !important}",
    "html body #profile .contact>ul:first-child::before{content:'!' !important;display:inline-flex !important;align-items:center !important;justify-content:center !important;flex:none !important;width:18px !important;height:18px !important;margin-right:6px !important;border-radius:50% !important;background:#ff2e93 !important;color:#fff !important;font-family:'Pretendard Variable',Pretendard,sans-serif !important;font-size:12px !important;font-weight:800 !important;line-height:1 !important;visibility:visible !important;opacity:1 !important}",
    "html body #receive_Y::before{content:'' !important;width:9px !important;height:9px !important;border-radius:50% !important;background:#171321 !important;border:2px solid #fff !important;box-sizing:border-box !important;flex:none !important;box-shadow:none !important}",
    "/* 페이지네이션: 숨김/화살표 강제 */",
    "html body #paging2 .tk-hide,html body #paging3 .tk-hide{display:none !important;visibility:hidden !important}",
    "html body #paging2 .tk-page.tk-arrow,html body #paging3 .tk-page.tk-arrow{display:inline-flex !important;align-items:center !important;justify-content:center !important;color:#171321 !important;background:#fff !important;background-image:none !important;border:2px solid #d8cdd9 !important;visibility:visible !important;opacity:1 !important}",
    "html body #paging2 .tk-page.tk-arrow.tk-disabled,html body #paging3 .tk-page.tk-arrow.tk-disabled{color:#9a8fa5 !important;background:#f4eff5 !important}",
    "html body #paging2 .tk-arrow-char,html body #paging3 .tk-arrow-char{display:inline-block !important;visibility:visible !important;opacity:1 !important;font-size:24px !important;line-height:1 !important;font-weight:800 !important;color:inherit !important;background:none !important;border:none !important}",
    "/* 문의 및 답변 / 이용후기 호버 제거 */",
    "html body #cont_qna tbody tr:hover,html body #cont_after tbody tr:hover,html body #cont_qna tbody tr:hover td,html body #cont_after tbody tr:hover td,html body #cont_qna tbody tr:hover td.qcontent,html body #cont_after tbody tr:hover td{background:transparent !important;background-color:transparent !important;background-image:none !important;box-shadow:none !important}",
    "html body #cont_qna tbody tr:hover td,html body #cont_after tbody tr:hover td,html body #cont_qna tbody tr:hover a,html body #cont_after tbody tr:hover a{color:inherit !important;text-decoration:none !important}",
    "html body #cont_qna td.qcontent .name,html body #cont_qna td.qcontent .date{color:#4a4257 !important}",
    "/* 문의 및 답변 / 이용후기 상하 간격 확대 */",
    "html body #cont_qna,html body #cont_after{margin-top:80px !important;margin-bottom:80px !important;padding-top:8px !important;padding-bottom:8px !important}",
    "html body #cont_qna .s_title,html body #cont_after .s_title{margin:0 0 32px !important;line-height:1.3 !important}",
    "html body #cont_qna .blank,html body #cont_after .blank,html body #cont_after .blank:first-of-type{height:32px !important}",
    "html body #cont_qna table,html body #cont_after table{margin-top:32px !important;margin-bottom:8px !important}",
    "html body #cont_qna thead tr,html body #cont_after thead tr{height:60px !important}",
    "html body #cont_qna th,html body #cont_after th{height:60px !important;min-height:60px !important;padding-top:18px !important;padding-bottom:18px !important}",
    "html body #cont_qna td,html body #cont_after td{padding-top:26px !important;padding-bottom:26px !important;line-height:1.6 !important}",
    "html body #cont_qna td.qcontent{padding:26px 18px !important}",
    "html body #paging2,html body #paging3{margin:40px 0 56px !important}",
    "html body #cont_qna .noticeIcon_o{margin-top:24px !important;margin-bottom:8px !important}"

    ,
    "/* 검수 최종 강제: 칩/호버 제거/간격 축소/페이지네이션 화살표/상단 카테고리 하단바 스타일 */",
    "html body div#profile div.after span.tk-cash-chip,html body div#profile div.after>div:not(.tk-cash-wrap){background:#2a2233 !important;background-color:#2a2233 !important;background-image:none !important;color:#fff !important;border:2px solid rgba(255,255,255,.45) !important;box-shadow:none !important;opacity:1 !important;visibility:visible !important}",
    "html body div#profile div.after span.tk-cash-chip *,html body div#profile div.after>div:not(.tk-cash-wrap) *{background:transparent !important;background-color:transparent !important;background-image:none !important;color:#fff !important}",
    "html body div#cont_qna table tbody tr:hover,html body div#cont_after table tbody tr:hover,html body div#cont_qna table tbody tr:hover td,html body div#cont_after table tbody tr:hover td,html body div#cont_qna table tbody tr:hover td *,html body div#cont_after table tbody tr:hover td *{background:transparent !important;background-color:transparent !important;background-image:none !important;box-shadow:none !important;text-decoration:none !important}",
    "html body div#cont_qna table tbody tr:hover td,html body div#cont_after table tbody tr:hover td{background:#fff !important;background-color:#fff !important}",
    "html body div#cont_qna{margin-top:56px !important;margin-bottom:20px !important;padding-top:0 !important;padding-bottom:0 !important}",
    "html body div#cont_after{margin-top:20px !important;margin-bottom:56px !important;padding-top:0 !important;padding-bottom:0 !important}",
    "html body div#cont_qna .s_title,html body div#cont_after .s_title{margin:0 0 20px !important}",
    "html body div#cont_qna .blank,html body div#cont_after .blank,html body div#cont_after .blank:first-of-type{height:16px !important}",
    "html body div#cont_qna table,html body div#cont_after table{margin-top:16px !important;margin-bottom:0 !important}",
    "html body div#cont_qna td,html body div#cont_after td{padding-top:18px !important;padding-bottom:18px !important}",
    "html body div#cont_qna td.qcontent{padding:18px !important}",
    "html body div#paging2,html body div#paging3{margin:24px 0 8px !important}",
    "html body div#paging2 .tk-page.tk-arrow,html body div#paging3 .tk-page.tk-arrow{display:inline-flex !important;align-items:center !important;justify-content:center !important;width:40px !important;min-width:40px !important;max-width:40px !important;height:40px !important;min-height:40px !important;padding:0 !important;background:#fff !important;background-color:#fff !important;background-image:none !important;color:#171321 !important;border:2px solid #d8cdd9 !important;border-radius:50% !important;opacity:1 !important;visibility:visible !important;overflow:visible !important;font-size:22px !important;line-height:1 !important}",
    "html body div#paging2 .tk-page.tk-arrow.tk-disabled,html body div#paging3 .tk-page.tk-arrow.tk-disabled{background:#f4eff5 !important;background-color:#f4eff5 !important;color:#9a8fa5 !important}",
    "html body div#paging2 .tk-arrow-char,html body div#paging3 .tk-arrow-char{display:inline-block !important;opacity:1 !important;visibility:visible !important;color:inherit !important;background:none !important;border:none !important;font-family:'Pretendard Variable',Pretendard,sans-serif !important;font-size:24px !important;font-weight:800 !important;line-height:1 !important;transform:translateY(-1px) !important}",
    "html body div#topUtil .menuTop{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-height:40px !important;height:40px !important;margin:12px 3px 0 !important;padding:10px 16px !important;background:#111 !important;background-color:#111 !important;background-image:none !important;color:#fff !important;border:none !important;border-radius:999px !important;box-shadow:none !important;font-family:'Pretendard Variable',Pretendard,-apple-system,'Apple SD Gothic Neo','Noto Sans KR',sans-serif !important;font-size:12px !important;font-weight:700 !important;letter-spacing:-.04em !important;line-height:1 !important;white-space:nowrap !important;transition:color .3s,background .3s !important}",
    "html body div#topUtil .menuTop p,html body div#topUtil .menuTop span,html body div#topUtil .menuTop a{background:transparent !important;background-color:transparent !important;background-image:none !important;color:#fff !important;font-family:'Pretendard Variable',Pretendard,-apple-system,'Apple SD Gothic Neo','Noto Sans KR',sans-serif !important;font-size:12px !important;font-weight:700 !important;letter-spacing:-.04em !important;line-height:1 !important;margin:0 !important;padding:0 !important}",
    "html body div#topUtil .menuTop:hover,html body div#topUtil .menuTop:focus-within{background:linear-gradient(90deg,#ff7a59,#ff2e93) !important;background-color:#ff2e93 !important;color:#fff !important;border-radius:999px !important}",
    "html body div#topUtil .menuTop:hover p,html body div#topUtil .menuTop:hover span,html body div#topUtil .menuTop:hover a{color:#fff !important;background:transparent !important}"


    ,
    "/* 문의 헤더: 문의 내용만 정중앙 (행 작성자/작성일 유지) */",
    "html body div#cont_qna th.listTh{text-align:center !important}",
    "html body div#cont_qna th.listTh .tk-th-row{display:flex !important;align-items:center !important;justify-content:center !important;width:100% !important;height:100% !important;text-align:center !important}",
    "html body div#cont_qna th.listTh .tk-th-row>span:first-child:not(.tk-th-mid),html body div#cont_qna th.listTh .tk-th-row>span:last-child:not(.tk-th-mid){display:none !important}",
    "html body div#cont_qna th.listTh .tk-th-mid{display:block !important;flex:none !important;margin:0 auto !important;text-align:center !important}"


    ,
    "/* 간격 정정: 문의 덩어리-후기 덩어리 사이만 넓게, 내부 정상 */",
    "html body div#cont_qna{margin-top:56px !important;margin-bottom:48px !important;padding-top:0 !important;padding-bottom:0 !important}",
    "html body div#cont_after{margin-top:48px !important;margin-bottom:56px !important;padding-top:0 !important;padding-bottom:0 !important}",
    "html body div#cont_qna .s_title,html body div#cont_after .s_title{margin:0 0 20px !important}",
    "html body div#cont_qna .blank,html body div#cont_after .blank,html body div#cont_after .blank:first-of-type{height:14px !important}",
    "html body div#cont_qna table,html body div#cont_after table{margin-top:14px !important;margin-bottom:0 !important}",
    "html body div#cont_qna td,html body div#cont_after td{padding-top:16px !important;padding-bottom:16px !important}",
    "html body div#cont_qna td.qcontent{padding:16px 18px !important}",
    "html body div#paging2,html body div#paging3{margin:20px 0 0 !important}"

  ].join("\n");
  try{
    var st=document.getElementById('tokiya-artmug-theme');
    if(!st){ st=document.createElement("style"); st.id="tokiya-artmug-theme"; (document.head||document.documentElement).appendChild(st); }
    st.textContent=CSS;
    if(document.fonts&&document.fonts.load){ document.fonts.load('14px "Cafe24 Ssurround"'); document.fonts.load('14px "Pretendard Variable"'); document.fonts.load('700 14px "Pretendard Variable"'); }
  }catch(e){}
})();

/* 최하단 정리: 페이지네이션 중복 숫자·빈 요소 숨김, 해시태그 띄어쓰기 */
(function(){
  'use strict';
  function fixPaging(id){
    var box=document.getElementById(id); if(!box) return;
    function norm(el){ return ((el&&el.textContent)||'').replace(/[\s\u00a0]+/g,'').trim(); }
    function tokens(el){ return ((el&&el.className&&el.className.baseVal!==undefined?el.className.baseVal:el.className)||'').toString().split(/\s+/); }
    function hasToken(el,names){ var t=tokens(el); return names.some(function(n){return t.indexOf(n)>-1;}); }
    function clickable(el){ if(el.hasAttribute&&el.hasAttribute('onclick')) return true; if(el.tagName==='A'){ var h=el.getAttribute('href')||''; if(h&&h!=='#'&&!/^javascript:void/.test(h)) return true; } return !!(el.querySelector&&el.querySelector('a[href]:not([href=\'#\']),[onclick]')); }
    Array.prototype.forEach.call(box.querySelectorAll('[data-tk-synthetic],.tk-arrow-char'),function(el){ if(el.parentNode) el.parentNode.removeChild(el); });
    var all=Array.prototype.slice.call(box.querySelectorAll('*'));
    all.forEach(function(el){ if(el.classList) el.classList.remove('tk-page','tk-current','tk-arrow','tk-disabled','tk-ellipsis','tk-hide'); el.style.display=''; });
    var items=all.filter(function(el){
      var t=norm(el), img=el.querySelector&&el.querySelector('img');
      if((!t&&!img)||t.length>12) return false;
      var leaf=!el.children||el.children.length===0||(img&&!t);
      var known=hasToken(el,['pn_page','pn_page_none','jum','on','current','active']);
      return clickable(el)||known||leaf;
    });
    items=items.filter(function(el){ return !items.some(function(o){ return o!==el&&o.contains(el); }); });
    var seen={}, visible=[];
    function hideWrap(el){
      var cur=el, t=norm(el);
      while(cur.parentElement&&cur.parentElement!==box&&norm(cur.parentElement)===t) cur=cur.parentElement;
      cur.classList.add('tk-hide'); el.classList.add('tk-hide');
    }
    items.forEach(function(el){
      var t=norm(el);
      var digits=t.replace(/[^\d]/g,'');
      if(/^\d+$/.test(t)||/^(\.\.\.|…|\.)+\d+$/.test(t)){
        if(seen[digits]){ hideWrap(el); return; }
        seen[digits]=el;
        if(!/^\d+$/.test(t)&&(!el.children||el.children.length===0)) el.textContent=digits;
      }
      visible.push(el);
    });
    visible.forEach(function(el,i){
      var t=norm(el);
      if(/^(\.\.\.|…|\.\.)$/.test(t)){
        var prev=visible[i-1], next=visible[i+1];
        var pn=prev&&/^\d+$/.test(norm(prev))?+norm(prev):null;
        var nn=next&&/^\d+$/.test(norm(next))?+norm(next):null;
        if(pn===null||nn===null||nn<=pn+1){ hideWrap(el); return; }
        el.classList.add('tk-page','tk-ellipsis'); return;
      }
      el.classList.add('tk-page');
      var isArrow=/^[<>\u2039\u203a\u3008\u3009\u25c0\u25b6\u2190\u2192]+$/.test(t)||(!!(el.querySelector&&el.querySelector('img'))&&!/^\d+$/.test(t));
      if(isArrow){ el.classList.add('tk-arrow'); var firstNum=visible.filter(function(v){return /^\d+$/.test(norm(v));})[0]; el.dataset.tkDir=(firstNum&&visible.indexOf(el)<visible.indexOf(firstNum))?'prev':'next'; if(!el.querySelector('.tk-arrow-char')){ var sp=document.createElement('span'); sp.className='tk-arrow-char'; sp.textContent=el.dataset.tkDir==='prev'?'\u2039':'\u203a'; el.appendChild(sp); } }
      var disabled=hasToken(el,['pn_page_none','disabled'])||!!(el.querySelector&&el.querySelector('.pn_page_none'));
      if(disabled||(isArrow&&!clickable(el))) el.classList.add('tk-disabled');
      var current=hasToken(el,['on','current','active'])||el.tagName==='B'||el.tagName==='STRONG'||!!(el.querySelector&&el.querySelector('.on,.current,.active,b,strong'))||(/^\d+$/.test(t)&&!clickable(el));
      if(current&&/^\d+$/.test(t)) el.classList.add('tk-current');
    });
    var curEl=visible.filter(function(el){return el.classList.contains('tk-current');})[0];
    var nums=visible.filter(function(el){return /^\d+$/.test(norm(el));}).map(function(el){return +norm(el);});
    if(curEl&&nums.length){
      var cur=+norm(curEl), arrows=visible.filter(function(el){return el.classList.contains('tk-arrow');});
      arrows.forEach(function(el,i){
        var isPrev=i===0||/^[<\u2039\u3008\u25c0\u2190]/.test(norm(el));
        if((isPrev&&cur<=Math.min.apply(null,nums))||(!isPrev&&cur>=Math.max.apply(null,nums))) el.classList.add('tk-disabled');
        el.classList.remove('tk-current');
      });
    }
    var arrowEls=visible.filter(function(el){return el.classList.contains('tk-arrow')&&!el.classList.contains('tk-hide');});
    if(!arrowEls.length&&visible.some(function(el){return /^\d+$/.test(norm(el));})){
      ['prev','next'].forEach(function(dir){
        var sp=document.createElement('span'); sp.className='tk-page tk-arrow tk-disabled'; sp.dataset.tkDir=dir; sp.dataset.tkSynthetic='1';
        var ch=document.createElement('span'); ch.className='tk-arrow-char'; ch.textContent=dir==='prev'?'\u2039':'\u203a'; sp.appendChild(ch);
        if(dir==='prev') box.insertBefore(sp,box.firstChild); else box.appendChild(sp); arrowEls.push(sp);
      });
    }
    arrowEls.forEach(function(el){
      el.style.setProperty('display','inline-flex','important'); el.style.setProperty('visibility','visible','important'); el.style.setProperty('opacity','1','important');
      var ch=el.querySelector('.tk-arrow-char');
      if(!ch){ ch=document.createElement('span'); ch.className='tk-arrow-char'; ch.textContent=(el.dataset.tkDir==='next')?'\u203a':'\u2039'; el.appendChild(ch); }
      ch.style.setProperty('display','inline-block','important'); ch.style.setProperty('visibility','visible','important'); ch.style.setProperty('opacity','1','important'); ch.style.setProperty('font-size','24px','important'); ch.style.setProperty('font-weight','800','important'); ch.style.setProperty('line-height','1','important'); ch.style.setProperty('color','inherit','important');
    });
    all.forEach(function(el){
      if(!norm(el)&&!(el.querySelector&&el.querySelector('img'))&&(!el.children||el.children.length===0)) el.classList.add('tk-hide');
    });
  }
  function fixTags(){
    var ul=document.querySelector('#detailViews>ul.tcenter:not(.fsize12)'); if(!ul||ul.dataset.tkFixed) return;
    ul.dataset.tkFixed='1';
    Array.prototype.forEach.call(ul.childNodes,function(n){
      if(n.nodeType===3 && n.nodeValue.indexOf('#')>-1){
        n.nodeValue=n.nodeValue.replace(/\u00a0/g,' ').replace(/#/g,' #').replace(/\s+/g,' ').trim()+' ';
      }
    });
  }
  function fixBadge(){
    var btn=document.getElementById('topbtn1'), el=document.getElementById('badge_sum');
    if(btn&&el&&!btn.contains(el)&&el.closest&&el.closest('#topUtil')) btn.appendChild(el);
    if(el) el.style.display=(el.textContent||'').trim()?'':'none';
  }
  
  function fixWish(){
    var img=document.querySelector('#profile .icon_wish img')||document.getElementById('wish_icon');
    if(!img||img.dataset.tkWish) return;
    img.dataset.tkWish='1';
    img.src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='%23ff3355' d='M12 21s-8-5.5-10-10C.5 7 2.5 4 6 4c2.2 0 3.6 1.2 6 3.5C14.4 5.2 15.8 4 18 4c3.5 0 5.5 3 4 7-2 4.5-10 10-10 10z'/></svg>";
  }
  function fixText(){
    fixWish();
    var q=document.querySelector('#payment .btn_qna');
    if(q){var _qh=q.innerHTML.replace(/답변(?=<|\d)/g,'답변 ').replace(/답변\s+(<font[^>]*>)\s*(\d+)\s*%\s*(<\/font>)/g,'답변 $1$2%$3').replace(/답변\s+(\d+)\s*%/g,'답변 $1%'); if(_qh!==q.innerHTML) q.innerHTML=_qh; }
    var qth=document.querySelector('#cont_qna th.listTh');
    if(qth&&qth.dataset.tkTh!=='2'){ qth.dataset.tkTh='2'; qth.innerHTML='<div class="tk-th-row tk-th-only"><span class="tk-th-mid">문의 내용</span></div>'; }
    var ap=document.querySelector('#cont_qna .answer_per');
    if(ap){var _ah=ap.innerHTML.replace(/(\d+)\s+%/g,'$1%'); if(_ah!==ap.innerHTML) ap.innerHTML=_ah; }
    Array.prototype.forEach.call(document.querySelectorAll('#detailViews>ul.caution'),function(ul){
      Array.prototype.forEach.call(ul.childNodes,function(n){
        if(n.nodeType===3) n.nodeValue=n.nodeValue.replace(/\s*:\s*/g,': ');
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('#goodsOrder .opBox div,#goodsOrder .opBox li'),function(el){
      Array.prototype.forEach.call(el.childNodes,function(n){
        if(n.nodeType===3) n.nodeValue=n.nodeValue.replace(/\(\s+/g,'(').replace(/\s+\)/g,')');
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('#cont_qna th.listTh,#cont_qna td.qcontent'),function(el){ el.colSpan=5; });
    Array.prototype.forEach.call(document.querySelectorAll('#cont_after col:last-child'),function(el){ el.style.width='20px'; el.style.display='table-column'; });
    Array.prototype.forEach.call(document.querySelectorAll('#profile .after>div'),function(el){ if(!el.dataset.tkCash && /현금영수증/.test(el.textContent||'')){ el.dataset.tkCash='1'; el.classList.add('tk-cash-wrap'); el.innerHTML='<span class="tk-cash-chip">현금영수증</span><span class="tk-cash-chip">계산서</span>'; } });
    Array.prototype.forEach.call(document.querySelectorAll('#profile .tk-cash-chip,#profile .after>div:not(.tk-cash-wrap)'),function(el){ el.style.setProperty('background','#2a2233','important'); el.style.setProperty('background-color','#2a2233','important'); el.style.setProperty('background-image','none','important'); el.style.setProperty('color','#fff','important'); el.style.setProperty('border','2px solid rgba(255,255,255,.45)','important'); el.style.setProperty('box-shadow','none','important'); });
    Array.prototype.forEach.call(document.querySelectorAll('#wrapBody a,#wrapBody button,#wrapBody input,#wrapBody span,#wrapBody div,#wrapBody li'),function(el){
      var t=(el.textContent||el.value||'').trim();
      var hasSameChild=Array.prototype.some.call(el.children||[],function(c){return (c.textContent||c.value||'').trim()===t;});
      if(/^(작품\s*수정|목록|목록보기)$/.test(t)&&!hasSameChild&&!el.dataset.tkPill){ el.dataset.tkPill='1';
        el.style.cssText+=';background-image:none !important;appearance:none !important;-webkit-appearance:none !important;box-shadow:none !important;display:inline-flex !important;align-items:center !important;justify-content:center !important;min-height:34px !important;padding:0 14px !important;background:#fff !important;color:#171321 !important;border:2px solid #e6dfe8 !important;border-radius:999px !important;font-size:12px !important;font-weight:700 !important;line-height:1.2 !important;text-decoration:none !important;vertical-align:middle !important;box-sizing:border-box !important';
      }
    });
  }
  function run(){ fixPaging('paging2'); fixPaging('paging3'); fixTags(); fixBadge(); fixText(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
  [300,1000,2500,5000].forEach(function(ms){ setTimeout(run,ms); });
  /* 옵저버 제거: fixText/fixPaging이 관찰 대상 DOM을 수정해 무한 루프 발생 */
})();

/* TOKIYA iframe 연동: 높이 자동 조절, 부모 화면 위치 전달, 앵커 스크롤, 모달 스크롤 잠금.
   하단바 도킹은 부모가 보내는 뷰포트 위치로 자식이 계산하므로 이 연동이 없으면 도킹이 깨진다. */
(function(){
  'use strict';
  var ORIGIN = 'https://namabirukudasai.github.io';
  function frame(){ return document.getElementById('tokiya-frame'); }
  function sendViewport(){
    var f = frame();
    if(!f || !f.contentWindow) return;
    var r = f.getBoundingClientRect();
    f.contentWindow.postMessage({
      type:'tokiya:viewport',
      top: -r.top,
      height: window.innerHeight || document.documentElement.clientHeight
    }, ORIGIN);
  }
  var ticking = false;
  function schedule(){
    if(ticking) return;
    ticking = true;
    requestAnimationFrame(function(){ ticking = false; sendViewport(); });
  }
  window.addEventListener('message', function(e){
    if(e.origin !== ORIGIN) return;
    var d = e.data || {};
    var f = frame();
    if(d.type === 'tokiya:height' && f && +d.height > 0){
      f.style.height = Math.ceil(+d.height) + 'px';
      schedule();
    }else if(d.type === 'tokiya:scrollTo' && f){
      var y = f.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) + (+d.top || 0);
      window.scrollTo({top:y, behavior:'smooth'});
    }else if(d.type === 'tokiya:modal'){
      document.documentElement.style.overflow = d.open ? 'hidden' : '';
    }else if(d.type === 'tokiya:ready'){
      var fb = document.getElementById('tokiya-fallback');
      if(fb) fb.style.display = 'none';
      schedule();
    }
  });
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  schedule();
})();

/* 긴급 복구: 본문 강제 표시. 아트머그 상세 영역이 접힌 상태(.detailinfo 높이 제한 +
   펼치기 버튼 숨김)면 iframe 본문이 통째로 안 보인다. 항상 펼쳐 보이게 고정한다. */
(function(){
  'use strict';
  function show(){
    try{
      var css = document.getElementById('tk-body-show');
      if(!css){
        css = document.createElement('style');
        css.id = 'tk-body-show';
        css.textContent = [
          '#detailViews,#custom_code,#tokiya-root,#tokiya-embed{display:block !important;visibility:visible !important;opacity:1 !important;height:auto !important;max-height:none !important;overflow:visible !important}',
          '#detailViews .detailinfo,#detailViews .showcontent,.detailinfo.showcontent{display:block !important;visibility:visible !important;opacity:1 !important;height:auto !important;max-height:none !important;overflow:visible !important}',
          '#tokiya-frame{display:block !important;visibility:visible !important;opacity:1 !important;width:100% !important;min-height:1200px !important;border:0 !important}'
        ].join('\n');
        (document.head || document.documentElement).appendChild(css);
      }
      ['detailViews','custom_code','tokiya-root','tokiya-embed'].forEach(function(id){
        var el = document.getElementById(id);
        if(el){ el.style.setProperty('display','block','important'); el.style.setProperty('height','auto','important'); el.style.setProperty('max-height','none','important'); el.style.setProperty('overflow','visible','important'); el.style.setProperty('visibility','visible','important'); el.style.setProperty('opacity','1','important'); }
      });
      document.querySelectorAll('#detailViews .detailinfo, #detailViews .showcontent').forEach(function(el){
        el.style.setProperty('display','block','important'); el.style.setProperty('height','auto','important'); el.style.setProperty('max-height','none','important'); el.style.setProperty('overflow','visible','important');
      });
      var f = document.getElementById('tokiya-frame');
      if(f){
        f.style.setProperty('display','block','important');
        f.style.setProperty('visibility','visible','important');
        f.style.setProperty('opacity','1','important');
        if(!f.getAttribute('src')) f.src = 'https://namabirukudasai.github.io/tokiya-artmug/?t=' + Date.now();
        var h = parseFloat(f.style.height) || 0;
        if(h < 600) f.style.setProperty('height','1200px','important');
      }
    }catch(e){}
  }
  show();
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
  window.addEventListener('load', show);
  [300,1000,2500,5000].forEach(function(ms){ setTimeout(show, ms); });
})();

/* 모바일 대응: 휴대폰에서 PC 페이지(/index.php)로 열리면 아트머그 모바일
   페이지(/m/...)로 보낸다. 테마 CSS에 미디어쿼리가 없어 PC 레이아웃이
   그대로 축소돼 보이던 문제 방지. 서버가 PC로 되돌리면(PC버전 쿠키 등)
   무한 리다이렉트를 막고 반응형 레이아웃으로 강제한다. */
(function(){
  'use strict';
  try{
    var path = location.pathname || '';
    var isMobilePath = /^\/m(\/|$)/.test(path);
    var ua = navigator.userAgent || '';
    var isPhone = /Android.*Mobile|iPhone|iPod|Windows Phone/i.test(ua) ||
      ((navigator.maxTouchPoints || 0) > 0 && Math.min(screen.width || 9999, screen.height || 9999) < 768);
    function responsive(){
      if(!document.querySelector('meta[name="viewport"]')){
        var m = document.createElement('meta');
        m.name = 'viewport';
        m.content = 'width=device-width, initial-scale=1';
        (document.head || document.documentElement).appendChild(m);
      }
      if(document.getElementById('tk-mobile-css')) return;
      var st = document.createElement('style');
      st.id = 'tk-mobile-css';
      st.textContent = [
        '@media (max-width:820px){',
        'html,body{width:100% !important;max-width:100% !important;overflow-x:hidden !important}',
        '#wrapBody,.siteWidth,.subContent{width:100% !important;max-width:100% !important;box-sizing:border-box !important}',
        '.siteWidth,.subContent{padding-left:12px !important;padding-right:12px !important}',
        '#goods_head{display:block !important;width:100% !important;max-width:100% !important}',
        '#big_img,#rightInfo{float:none !important;width:100% !important;max-width:100% !important;margin:0 0 16px !important;box-sizing:border-box !important}',
        '#big_img img{width:100% !important;height:auto !important}',
        '#profile,#goodsInfo,#goodsOrder{margin-right:0 !important}',
        '#topUtil .menuTop{display:none !important}',
        'img{max-width:100% !important}',
        'table{width:100% !important;max-width:100% !important}',
        '#tokiya-frame{width:100% !important;max-width:100% !important}',
        '}'
      ].join('\n');
      (document.head || document.documentElement).appendChild(st);
    }
    if(isMobilePath){ responsive(); return; }
    if(!isPhone) return;
    var key = 'tk-m-redirect:' + path + location.search;
    var tried = false;
    try{ tried = !!sessionStorage.getItem(key); }catch(e){}
    if(tried){ responsive(); return; }
    try{ sessionStorage.setItem(key, '1'); }catch(e){}
    location.replace('/m' + path + location.search + location.hash);
  }catch(e){}
})();
