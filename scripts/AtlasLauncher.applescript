property atlasURL : "http://127.0.0.1:5173/"

on run
	set projectDir to (POSIX path of (path to home folder)) & "music-atlas"
	set launcherScript to projectDir & "/scripts/atlas-launcher.sh"
	set isRunning to false
	try
		set statusOut to do shell script quoted form of launcherScript & " status"
		if statusOut contains "running" then
			set isRunning to true
		end if
	on error
		set isRunning to false
	end try

	if isRunning then
		try
			set dialogResult to display dialog "《声律舆图 · Atlas of Sound》正在本地运行中：" & return & atlasURL & return & return & "你可以直接打开网页、关闭后台服务，或通过代理刷新公有领域名画与肖像。" with title "声律舆图 · 服务控制" buttons {"关闭服务", "刷新图源", "打开网页"} default button "打开网页"
			set chosen to button returned of dialogResult
		on error number -128
			return
		end try

		if chosen is "打开网页" then
			open location atlasURL
		else if chosen is "关闭服务" then
			do shell script quoted form of launcherScript & " stop"
			display notification "后台预览服务已安全停止。" with title "声律舆图" subtitle "服务已关闭"
		else if chosen is "刷新图源" then
			display notification "正在通过代理核验 Wikimedia Commons 公有领域图源，请稍候……" with title "声律舆图" subtitle "刷新图源中"
			try
				set fetchOut to do shell script quoted form of launcherScript & " fetch-media"
				display dialog "公有领域图源核验完成！" & return & return & "刷新浏览器页面即可看到最新加载的历史名画与作曲家肖像。" with title "声律舆图 · 图源更新完成" buttons {"打开网页", "好"} default button "打开网页"
				if button returned of result is "打开网页" then
					open location atlasURL
				end if
			on error errMsg
				display dialog "图源核验未能完成，请确认本机代理已开启后重试。" & return & return & errMsg with title "声律舆图 · 图源刷新提示" buttons {"好"} default button "好"
			end try
		end if
	else
		try
			do shell script quoted form of launcherScript & " start"
			open location atlasURL
			display notification "本地服务已启动并自动打开浏览器；再次双击此图标可一键关闭服务。" with title "声律舆图" subtitle "已启动 · 127.0.0.1:5173"
		on error errMsg
			display dialog "启动《声律舆图》失败，请检查 " & projectDir & "/.atlas-server.log。" & return & return & errMsg with title "声律舆图 · 启动失败" buttons {"好"} default button "好"
		end try
	end if
end run
