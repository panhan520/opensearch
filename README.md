本仓库主要存储日志查询模块的 OpenSearch 源码与开发相关。

# OpenSearch Dashboards 2.19.3

## 环境要求

- Node.js **18.x**（推荐 v18.20.2）
- Yarn（如果没有，先安装）

## 安装 Yarn

```bash
npm install -g yarn
```

## 初始化依赖

```bash
yarn osd bootstrap
```

## 启动 OpenSearch Dashboards

```bash
yarn start --no-base-path --dev
```

## 启动后可访问：

```bash
http://localhost:9001

```

## 服务端打包产物

## 目前版本跳过了登录，所以把 security 的插件给禁用掉了，其他的的一些命令不生效，所以直接改源码了，若是需要正常显示出登录页面，请去这个目录下把相应的代码注释掉

## src\core\server\plugins\plugins_service.ts

## 直接搜 securityDashboards

## 进入服务器 02,如位置有变，请咨询相应的人员

```bash
sudo -i
cd /data/opensearch-zh
git pull
su opensearch
yarn osd bootstrap
cd plugins  ## 查看这里面有多少个插件，应该可以一键打包的，但是试了很多次都不成功，所以只能手动进来plugins里面的每个插件里面进行打包，
## 分别进入每个插件目录，然后执行 yarn build，securityDashboards 除外
## 目前是两个插件
cd xxxx
yarn build

## 打包构建
yarn build-platform --skip-os-packages --linux --with-translations
cd /data/opensearch-zh/build/opensearch-dashboards-2.19.3-linux-x64
## 把插件 notifications 的包移动到 bin/opensearch-dashboards-plugin
bin/opensearch-dashboards-plugin install file:///data/opensearch-zh/plugins/dashboards-notifications/build/notifications-dashboards-2.19.3.0.zip
## 把插件 index-management-dashboards 的包移动到 bin/opensearch-dashboards-plugin
bin/opensearch-dashboards-plugin install file:///data/opensearch-zh/plugins/index-management-dashboards-plugin/build/index-management-dashboards-2.19.0.0.zip
## 执行运行  以下执行二选一

./bin/opensearch-dashboards  ## 前台运行

nohup ./bin/opensearch-dashboards > dashboards.log 2>&1 &   ## 后台运行

```

## 查看进程

ps -ef | grep opensearch-dashboards

## 删除 build

rm -rf /data/opensearch-zh/build

## 确认插件目录是否包含 opensearch_dashboards.json

ls build/opensearch-dashboards-2.19.3-SNAPSHOT-linux-x64/plugins/security_dashboards_plugin/

## 配置服务端地址

根目录下的 config/opensearch_dashboards.yml
